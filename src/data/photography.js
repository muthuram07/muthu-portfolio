const REMOTE_FALLBACK_ENDPOINT = 'https://photography-muthu.vercel.app/api/gallery-images';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatCameraTimestamp(raw) {
  const match = raw.match(/(?:^|[^0-9])(20\d{2})(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])(?:[^0-9]|$)/);
  if (!match) return null;
  const [, year, monthStr, dayStr] = match;
  const monthName = MONTHS[Number.parseInt(monthStr, 10) - 1];
  const day = Number.parseInt(dayStr, 10);
  if (!monthName) return null;

  const upper = raw.toUpperCase();
  const modeTag = upper.includes('PORTRAIT')
    ? 'Portrait'
    : upper.includes('PANO')
      ? 'Panorama'
      : upper.includes('NIGHT')
        ? 'Night Study'
        : null;

  return modeTag ? `${monthName} ${day}, ${year} · ${modeTag}` : `${monthName} ${day}, ${year}`;
}

function formatTitle(rawTitle, index) {
  const base = (rawTitle || '').replace(/\.[a-z0-9]+$/i, '').trim();
  const cameraLabel = formatCameraTimestamp(base);
  if (cameraLabel) {
    return `${cameraLabel} · #${String(index + 1).padStart(2, '0')}`;
  }

  const cleaned = base
    .replace(/[_-][a-z0-9]{6}$/i, '')
    .replace(/[-_.]+/g, ' ')
    .trim();

  if (!cleaned) {
    return `Frame ${String(index + 1).padStart(2, '0')}`;
  }

  return cleaned.replace(/\b\w/g, (char) => char.toUpperCase());
}

function upgradeCloudinaryTransform(url, transform) {
  if (!url || !url.includes('/upload/')) return url;
  // Replace existing f_auto,q_auto,w_... segment if present, else inject after /upload/
  if (/\/upload\/[^/]*w_\d+[^/]*\//.test(url)) {
    return url.replace(/\/upload\/[^/]+\//, `/upload/${transform}/`);
  }
  return url.replace('/upload/', `/upload/${transform}/`);
}

export function normalizeGalleryItems(rawImages = []) {
  return rawImages
    .filter((item) => item && (typeof item === 'string' || typeof item.src === 'string'))
    .map((item, idx) => {
      const obj = typeof item === 'string' ? { src: item, alt: '' } : item;
      const src = upgradeCloudinaryTransform(obj.src, 'f_auto,q_auto,w_1200');
      const fullSrc = obj.fullSrc || upgradeCloudinaryTransform(obj.src, 'f_auto,q_auto:best,w_2000');
      const thumbSrc = obj.thumbSrc || upgradeCloudinaryTransform(obj.src, 'f_auto,q_auto,w_640');
      const title = formatTitle(obj.title || obj.alt, idx);

      return {
        id: obj.id || `photo-${idx}-${src.slice(-16)}`,
        src,
        fullSrc,
        thumbSrc,
        alt: obj.alt || title,
        title,
        collection: obj.collection || 'Archive',
        width: obj.width || null,
        height: obj.height || null,
        indexLabel: String(idx + 1).padStart(2, '0'),
      };
    });
}

async function fetchFromEndpoint(endpoint, signal) {
  const response = await fetch(endpoint, { signal });
  if (!response.ok) {
    throw new Error(`Gallery API responded with status ${response.status}`);
  }
  const data = await response.json();
  if (!Array.isArray(data?.images)) {
    throw new Error(data?.error || 'Unexpected gallery payload');
  }
  return normalizeGalleryItems(data.images);
}

export async function fetchGalleryImages(signal) {
  // 1. Try local /api/gallery-images (Vercel serverless function or Vite dev proxy)
  try {
    const localImages = await fetchFromEndpoint('/api/gallery-images', signal);
    if (localImages.length > 0) {
      return { images: localImages, source: 'api' };
    }
  } catch (err) {
    if (signal?.aborted) throw err;
  }

  // 2. Fallback to deployed photography endpoint
  const remoteImages = await fetchFromEndpoint(REMOTE_FALLBACK_ENDPOINT, signal);
  return { images: remoteImages, source: 'remote' };
}

/**
 * Generates local procedural optical test plates purely on canvas
 * when offline or when no remote API is reachable.
 */
export function createOfflineSamplePlates() {
  if (typeof document === 'undefined') return [];

  const specs = [
    { title: 'Madurai Twilight Study', code: '09.9252° N · 78.1198° E', c1: '#0f172a', c2: '#22d3ee', c3: '#6366f1' },
    { title: 'Monsoon Horizon', code: 'F/2.8 · 1/500S · ISO 200', c1: '#050814', c2: '#38bdf8', c3: '#818cf8' },
    { title: 'Temple Corridor Light', code: '35MM · GOLDEN HOUR', c1: '#0b1120', c2: '#2dd4bf', c3: '#6366f1' },
    { title: 'Night Transit Geometry', code: '50MM · LONG EXPOSURE', c1: '#090d1a', c2: '#22d3ee', c3: '#a78bfa' },
    { title: 'Coastal Fog Silhouette', code: '85MM · F/1.8 · RAW', c1: '#070b14', c2: '#0ea5e9', c3: '#6366f1' },
    { title: 'Architecture In Obsidian', code: '24MM · SHIFT LENS', c1: '#050505', c2: '#22d3ee', c3: '#4f46e5' },
  ];

  return specs.map((spec, idx) => {
    const canvas = document.createElement('canvas');
    canvas.width = 960;
    canvas.height = 640;
    const ctx = canvas.getContext('2d');

    if (ctx) {
      const grad = ctx.createLinearGradient(0, 0, 960, 640);
      grad.addColorStop(0, spec.c1);
      grad.addColorStop(0.55, '#090f1e');
      grad.addColorStop(1, '#050505');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 960, 640);

      const orb = ctx.createRadialGradient(620, 250, 20, 620, 250, 340);
      orb.addColorStop(0, `${spec.c2}55`);
      orb.addColorStop(0.45, `${spec.c3}33`);
      orb.addColorStop(1, 'transparent');
      ctx.fillStyle = orb;
      ctx.fillRect(0, 0, 960, 640);

      ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(42, 42, 876, 556);

      ctx.beginPath();
      ctx.arc(480, 320, 140, 0, Math.PI * 2);
      ctx.strokeStyle = `${spec.c2}66`;
      ctx.stroke();

      ctx.fillStyle = '#e2e8f0';
      ctx.font = '600 28px Inter, sans-serif';
      ctx.fillText(spec.title, 72, 505);

      ctx.fillStyle = spec.c2;
      ctx.font = '500 16px monospace';
      ctx.fillText(`PLATE 0${idx + 1} // ${spec.code}`, 72, 540);
    }

    const dataUrl = canvas.toDataURL('image/png');
    return {
      id: `offline-plate-${idx + 1}`,
      src: dataUrl,
      fullSrc: dataUrl,
      thumbSrc: dataUrl,
      alt: spec.title,
      title: spec.title,
      collection: 'Offline Preview',
      width: 960,
      height: 640,
      indexLabel: String(idx + 1).padStart(2, '0'),
    };
  });
}
