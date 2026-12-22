const CACHE_TTL_MS = 5 * 60 * 1000;
const REMOTE_PHOTOGRAPHY_API = 'https://photography-muthu.vercel.app/api/gallery-images';
let galleryCache = null;

function getEnv(name) {
  if (typeof globalThis.Netlify !== 'undefined' && globalThis.Netlify?.env?.get) {
    const val = globalThis.Netlify.env.get(name);
    if (val) return val;
  }
  return process.env[name];
}

function toTitle(publicId) {
  const base = (publicId.split('/').pop() ?? publicId).replace(/[-_]+/g, ' ').trim();
  return base || 'Untitled Frame';
}

function toCollection(publicId, configuredFolder) {
  const parts = publicId.split('/').filter(Boolean);
  if (parts.length <= 1) return 'Archive';

  const rootParts = (configuredFolder || '').split('/').filter(Boolean);
  const remaining =
    rootParts.length > 0 && parts[0] === rootParts[0] ? parts.slice(rootParts.length) : parts;

  if (remaining.length <= 1) return 'Curated';
  const raw = remaining[0].replace(/[-_]+/g, ' ').trim();
  return raw.replace(/\b\w/g, (ch) => ch.toUpperCase()) || 'Curated';
}

function transformedUrl(secureUrl, transform) {
  return secureUrl.replace('/upload/', `/upload/${transform}/`);
}

function isLikelyPersonalUpload(publicId) {
  const base = publicId.split('/').pop() ?? publicId;
  const upper = base.toUpperCase();

  return (
    /^IMG[-_]?\d/.test(upper) ||
    /^PXL[-_]?\d/.test(upper) ||
    /^MVIMG[-_]?\d/.test(upper) ||
    /^VID[-_]?\d/.test(upper) ||
    /^DSC[-_]?\d/.test(upper) ||
    /^PHOTO[-_]?\d/.test(upper) ||
    /^20\d{6}/.test(upper)
  );
}

function jsonResponse(payload, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      ...extraHeaders,
    },
  });
}

async function fetchFromRemoteFallback() {
  const response = await fetch(REMOTE_PHOTOGRAPHY_API, {
    headers: { Accept: 'application/json' },
  });

  if (!response.ok) {
    throw new Error(`Remote photography API responded with status ${response.status}`);
  }

  const data = await response.json();
  if (!Array.isArray(data?.images)) {
    throw new Error(data?.error || 'Remote photography API returned invalid payload');
  }

  return data.images;
}

export default async function handler(req) {
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, OPTIONS',
      },
    });
  }

  if (req.method !== 'GET') {
    return jsonResponse({ error: 'Method not allowed' }, 405);
  }

  if (galleryCache && Date.now() < galleryCache.expiresAt) {
    return jsonResponse(
      { images: galleryCache.images },
      200,
      { 'Cache-Control': 'public, max-age=300' }
    );
  }

  const cloudName = getEnv('CLOUDINARY_CLOUD_NAME');
  const apiKey = getEnv('CLOUDINARY_API_KEY');
  const apiSecret = getEnv('CLOUDINARY_API_SECRET');

  if (!cloudName || !apiKey || !apiSecret) {
    try {
      const images = await fetchFromRemoteFallback();
      galleryCache = {
        images,
        expiresAt: Date.now() + CACHE_TTL_MS,
      };
      return jsonResponse(
        { images, source: 'proxy' },
        200,
        { 'Cache-Control': 'public, max-age=300' }
      );
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown error';
      return jsonResponse(
        { error: `Missing Cloudinary credentials and fallback proxy failed: ${message}` },
        502
      );
    }
  }

  const configuredFolder = (getEnv('CLOUDINARY_PORTFOLIO_FOLDER') || '').trim();
  const configuredMax = Number.parseInt(getEnv('CLOUDINARY_MAX_IMAGES') || '36', 10);
  const maxImages = Number.isFinite(configuredMax)
    ? Math.min(Math.max(configuredMax, 12), 80)
    : 36;
  const folderPrefix = configuredFolder
    ? configuredFolder.endsWith('/')
      ? configuredFolder
      : `${configuredFolder}/`
    : null;

  const auth = Buffer.from(`${apiKey}:${apiSecret}`).toString('base64');
  const images = [];

  try {
    const params = new URLSearchParams({
      type: 'upload',
      max_results: '120',
    });
    if (folderPrefix) {
      params.set('prefix', folderPrefix);
    }

    const url = `https://api.cloudinary.com/v1_1/${cloudName}/resources/image?${params.toString()}`;
    const response = await fetch(url, {
      headers: { Authorization: `Basic ${auth}` },
    });

    if (!response.ok) {
      const errorText = await response.text();
      return jsonResponse(
        { error: `Cloudinary API error (${response.status}): ${errorText}` },
        500
      );
    }

    const data = await response.json();
    const batch = data.resources ?? [];

    for (const resource of batch) {
      const format = (resource.format || '').toLowerCase();
      const publicId = (resource.public_id || '').toLowerCase();
      const secureUrl = (resource.secure_url || '').toLowerCase();
      const isSupportedFormat = ['jpg', 'jpeg', 'png', 'webp'].includes(format);
      const isSampleAsset =
        publicId.startsWith('samples/') ||
        publicId === 'sample' ||
        publicId.includes('/sample') ||
        secureUrl.includes('/samples/');
      const isPersonalCandidate = folderPrefix ? true : isLikelyPersonalUpload(resource.public_id);

      if (
        !isSupportedFormat ||
        isSampleAsset ||
        resource.resource_type !== 'image' ||
        !isPersonalCandidate
      ) {
        continue;
      }

      const title = toTitle(resource.public_id);
      images.push({
        id: resource.asset_id || resource.public_id,
        src: transformedUrl(resource.secure_url, 'f_auto,q_auto,w_1200'),
        fullSrc: transformedUrl(resource.secure_url, 'f_auto,q_auto:best,w_2000'),
        thumbSrc: transformedUrl(resource.secure_url, 'f_auto,q_auto,w_640'),
        alt: title,
        title,
        collection: toCollection(resource.public_id, configuredFolder),
        width: resource.width || null,
        height: resource.height || null,
      });

      if (images.length >= maxImages) {
        break;
      }
    }

    galleryCache = {
      images,
      expiresAt: Date.now() + CACHE_TTL_MS,
    };

    return jsonResponse(
      { images, source: 'cloudinary' },
      200,
      { 'Cache-Control': 'public, max-age=300' }
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return jsonResponse({ error: `Failed to fetch Cloudinary images: ${message}` }, 500);
  }
}
