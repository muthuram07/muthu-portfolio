import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion as Motion } from 'framer-motion';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Expand,
  Grid,
  Layers,
  Pause,
  Play,
  RefreshCw,
} from 'lucide-react';
import InfiniteGallery3D from '../components/photography/InfiniteGallery3D.jsx';
import PhotoLightbox from '../components/photography/PhotoLightbox.jsx';
import {
  createOfflineSamplePlates,
  fetchGalleryImages,
} from '../data/photography.js';
import * as styles from './PhotographyPage.css.ts';

export default function PhotographyPage({ onNavigateHome }) {
  const galleryRef = useRef(null);

  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isOfflinePreview, setIsOfflinePreview] = useState(false);

  const [viewMode, setViewMode] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return 'sheet';
    }
    return 'tunnel';
  });

  const [autoPlay, setAutoPlay] = useState(true);
  const [activeCollection, setActiveCollection] = useState('All');
  const [focalIndex, setFocalIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [isScrollingActive, setIsScrollingActive] = useState(false);

  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setReducedMotion(e.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  const loadPortfolioPhotos = useCallback(async (signal) => {
    setLoading(true);
    setError(null);
    setIsOfflinePreview(false);
    try {
      const result = await fetchGalleryImages(signal);
      if (signal?.aborted) return;
      setImages(result.images);
      setFocalIndex(0);
    } catch (err) {
      if (signal?.aborted) return;
      const msg = err instanceof Error ? err.message : 'Unable to reach photography archive.';
      setError(msg);
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadPortfolioPhotos(controller.signal);
    return () => controller.abort();
  }, [loadPortfolioPhotos]);

  const collections = useMemo(() => {
    const unique = Array.from(new Set(images.map((img) => img.collection).filter(Boolean)));
    return unique.length > 1 ? ['All', ...unique] : [];
  }, [images]);

  const filteredImages = useMemo(() => {
    if (activeCollection === 'All' || collections.length === 0) return images;
    return images.filter((img) => img.collection === activeCollection);
  }, [images, activeCollection, collections.length]);

  const safeFocalIndex =
    filteredImages.length > 0 ? Math.min(focalIndex, filteredImages.length - 1) : 0;
  const focalImage = filteredImages[safeFocalIndex] || null;

  const handleOpenLightbox = useCallback((index) => {
    setLightboxIndex(index);
  }, []);

  const handleStepLightbox = useCallback(
    (delta) => {
      if (filteredImages.length === 0) return;
      setLightboxIndex((prev) => {
        if (prev === null) return 0;
        return (prev + delta + filteredImages.length) % filteredImages.length;
      });
    },
    [filteredImages.length]
  );

  const handleLoadOfflinePreview = () => {
    const plates = createOfflineSamplePlates();
    setImages(plates);
    setError(null);
    setIsOfflinePreview(true);
    setFocalIndex(0);
  };

  // Spacebar toggles auto-play in tunnel mode when lightbox is closed
  useEffect(() => {
    if (viewMode !== 'tunnel' || lightboxIndex !== null) return undefined;
    const onKeyDown = (e) => {
      if (e.code === 'Space' && document.activeElement?.tagName !== 'BUTTON') {
        e.preventDefault();
        setAutoPlay((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [viewMode, lightboxIndex]);

  const handleWebGLFallback = useCallback(() => {
    setViewMode('sheet');
  }, []);

  const handleSelectCollection = (col) => {
    setActiveCollection(col);
    setFocalIndex(0);
  };

  return (
    <main className={styles.pageRoot} aria-label="Photography Exhibition">
      {/* ── 3D Z-Depth Tunnel Mode ── */}
      {viewMode === 'tunnel' ? (
        <section className={styles.tunnelViewport}>
          {/* Editorial Title Overlay (softly dims during active scrolling) */}
          <div
            className={`${styles.editorialOverlay} ${isScrollingActive ? styles.editorialDimmed : ''}`}
          >
            <Motion.div
              className={styles.editorialHeaderBlock}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              <div className={styles.eyebrowRow}>
                <span className={styles.coordBadge}>
                  <span className={styles.beaconDot} aria-hidden="true" />
                  9.9252° N · 78.1198° E · Visual Archive
                </span>
                <span className={styles.tamilCaption} aria-hidden="true">
                  ஒளிப்பதிவு
                </span>
              </div>
              <h1 className={styles.pageTitle}>
                Light, Time &amp; <span className={styles.titleOutline}>Frame</span>
              </h1>
            </Motion.div>

            <button
              type="button"
              className={styles.topRightBackBtn}
              onClick={() => onNavigateHome?.()}
            >
              <ArrowLeft size={14} />
              <span>Portfolio</span>
            </button>
          </div>

          {/* Optical Viewfinder Corner Reticles */}
          <div className={styles.reticleFrame} aria-hidden="true">
            <span className={styles.cornerTL} />
            <span className={styles.cornerTR} />
            <span className={styles.cornerBL} />
            <span className={styles.cornerBR} />
          </div>

          {/* Loading State */}
          {loading && (
            <div className={styles.stateCenter}>
              <div className={styles.apertureSpinner} aria-hidden="true" />
              <p className={styles.hintCaption}>CALIBRATING CLOUDINARY ARCHIVE…</p>
            </div>
          )}

          {/* Error State with Retry + Offline Preview */}
          {!loading && error && filteredImages.length === 0 && (
            <div className={styles.stateCenter}>
              <div className={styles.stateCard}>
                <span className={styles.coordBadge}>Archive Offline</span>
                <p style={{ margin: 0, color: '#cbd5e1', fontSize: '0.94rem', lineHeight: 1.65 }}>
                  Could not load the remote Cloudinary feed right now ({error}).
                </p>
                <div className={styles.stateActions}>
                  <button
                    type="button"
                    className={styles.primaryActionBtn}
                    onClick={() => loadPortfolioPhotos()}
                  >
                    <RefreshCw size={15} />
                    <span>Retry Feed</span>
                  </button>
                  <button
                    type="button"
                    className={styles.secondaryActionBtn}
                    onClick={handleLoadOfflinePreview}
                  >
                    <span>Preview 3D Plates</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Enhanced 3D Infinite Tunnel Canvas */}
          {!loading && filteredImages.length > 0 && (
            <InfiniteGallery3D
              ref={galleryRef}
              images={filteredImages}
              speed={1.15}
              zSpacing={3.2}
              visibleCount={Math.min(12, Math.max(8, filteredImages.length))}
              autoPlay={autoPlay}
              isPaused={lightboxIndex !== null}
              reducedMotion={reducedMotion}
              onSelectImage={handleOpenLightbox}
              onActiveFrameChange={setFocalIndex}
              onScrollActivityChange={setIsScrollingActive}
              onWebGLFallback={handleWebGLFallback}
              className={styles.galleryCanvasWrap}
            />
          )}
        </section>
      ) : (
        /* ── Contact Sheet Grid Mode ── */
        <section className={styles.sheetSection}>
          <div className={styles.sheetHeader}>
            <div className={styles.editorialHeaderBlock}>
              <div className={styles.eyebrowRow}>
                <span className={styles.coordBadge}>
                  <span className={styles.beaconDot} aria-hidden="true" />
                  Contact Sheet · {filteredImages.length} Frames
                </span>
                <span className={styles.tamilCaption} aria-hidden="true">
                  ஒளிப்பதிவு
                </span>
              </div>
              <h1 className={styles.pageTitle}>
                Light, Time &amp; <span className={styles.titleOutline}>Frame</span>
              </h1>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
              {collections.length > 0 && (
                <div className={styles.filterBar} role="tablist" aria-label="Filter collections">
                  {collections.map((col) => {
                    const active = activeCollection === col;
                    return (
                      <button
                        key={col}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        className={`${styles.filterTab} ${active ? styles.filterTabActive : ''}`}
                        onClick={() => handleSelectCollection(col)}
                      >
                        {col}
                        {active && (
                          <Motion.span
                            layoutId="photo-collection-pill"
                            className={styles.filterActiveBg}
                            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              <button
                type="button"
                className={styles.topRightBackBtn}
                onClick={() => onNavigateHome?.()}
              >
                <ArrowLeft size={14} />
                <span>Portfolio</span>
              </button>
            </div>
          </div>

          {loading ? (
            <div style={{ padding: '5rem 0', display: 'grid', placeItems: 'center', gap: '1rem' }}>
              <div className={styles.apertureSpinner} aria-hidden="true" />
              <p className={styles.hintCaption}>LOADING PHOTOGRAPHS…</p>
            </div>
          ) : error && filteredImages.length === 0 ? (
            <div style={{ padding: '4rem 0', display: 'grid', placeItems: 'center' }}>
              <div className={styles.stateCard}>
                <span className={styles.coordBadge}>Archive Offline</span>
                <p style={{ margin: 0, color: '#cbd5e1', fontSize: '0.94rem', lineHeight: 1.65 }}>
                  Could not load the remote Cloudinary feed ({error}).
                </p>
                <div className={styles.stateActions}>
                  <button
                    type="button"
                    className={styles.primaryActionBtn}
                    onClick={() => loadPortfolioPhotos()}
                  >
                    <RefreshCw size={15} />
                    <span>Retry Feed</span>
                  </button>
                  <button
                    type="button"
                    className={styles.secondaryActionBtn}
                    onClick={handleLoadOfflinePreview}
                  >
                    <span>Preview Sample Plates</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className={styles.contactGrid}>
              {filteredImages.map((img, idx) => (
                <Motion.button
                  key={img.id}
                  type="button"
                  className={styles.sheetCard}
                  onClick={() => handleOpenLightbox(idx)}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.4, delay: Math.min(idx * 0.03, 0.24), ease: 'easeOut' }}
                  aria-label={`Inspect ${img.title}`}
                >
                  <img
                    src={img.thumbSrc || img.src}
                    alt={img.alt}
                    loading="lazy"
                    className={styles.sheetImg}
                  />
                  <div className={styles.sheetCardOverlay}>
                    <div className={styles.sheetCardMeta}>
                      <span className={styles.sheetCardIndex}>
                        {img.indexLabel} // {img.collection}
                      </span>
                      <Expand size={14} style={{ color: '#22d3ee' }} />
                    </div>
                    <p className={styles.sheetCardTitle}>{img.title}</p>
                  </div>
                </Motion.button>
              ))}
            </div>
          )}
        </section>
      )}

      {/* ── Bottom Viewfinder Control Dock ── */}
      <div className={styles.hudDockWrap}>
        <div className={styles.hudDock}>
          {focalImage ? (
            <button
              type="button"
              className={styles.focalButton}
              onClick={() => handleOpenLightbox(safeFocalIndex)}
              aria-label={`Inspect active frame: ${focalImage.title}`}
            >
              <span className={styles.focalCode}>
                {String(safeFocalIndex + 1).padStart(2, '0')}/
                {String(filteredImages.length).padStart(2, '0')}
              </span>
              <span className={styles.focalTitle}>{focalImage.title}</span>
              <Expand size={13} style={{ color: '#94a3b8', flexShrink: 0 }} />
            </button>
          ) : (
            <span className={styles.focalCode}>
              {isOfflinePreview ? 'OFFLINE PLATES' : 'OPTICAL ARCHIVE'}
            </span>
          )}

          {viewMode === 'tunnel' && filteredImages.length > 0 && (
            <div className={styles.transportGroup} aria-label="Tunnel scroll controls">
              <button
                type="button"
                className={styles.iconBtn}
                onClick={() => galleryRef.current?.stepBackward()}
                aria-label="Scroll backward through gallery"
                title="Previous frames"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                className={styles.iconBtn}
                onClick={() => setAutoPlay((prev) => !prev)}
                aria-label={autoPlay ? 'Pause auto-drift' : 'Resume auto-drift'}
                title={autoPlay ? 'Pause auto-drift (Space)' : 'Resume auto-drift (Space)'}
              >
                {autoPlay ? <Pause size={14} /> : <Play size={14} />}
              </button>
              <button
                type="button"
                className={styles.iconBtn}
                onClick={() => galleryRef.current?.stepForward()}
                aria-label="Scroll forward through gallery"
                title="Next frames"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          )}

          <div className={styles.viewSwitchTrack} role="tablist" aria-label="Gallery view mode">
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'tunnel'}
              className={`${styles.viewSwitchBtn} ${viewMode === 'tunnel' ? styles.viewSwitchBtnActive : ''}`}
              onClick={() => setViewMode('tunnel')}
            >
              <Layers size={13} />
              <span>3D Tunnel</span>
              {viewMode === 'tunnel' && (
                <Motion.span
                  layoutId="photo-view-mode-pill"
                  className={styles.viewSwitchPill}
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'sheet'}
              className={`${styles.viewSwitchBtn} ${viewMode === 'sheet' ? styles.viewSwitchBtnActive : ''}`}
              onClick={() => setViewMode('sheet')}
            >
              <Grid size={13} />
              <span>Contact Sheet</span>
              {viewMode === 'sheet' && (
                <Motion.span
                  layoutId="photo-view-mode-pill"
                  className={styles.viewSwitchPill}
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
            </button>
          </div>
        </div>

        <p className={styles.hintCaption}>
          {viewMode === 'tunnel'
            ? 'Scroll · Drag or Swipe · Arrow Keys · Click Any Frame to Inspect'
            : 'Click Any Photograph for Full-Screen Lightbox Inspection'}
        </p>
      </div>

      {/* ── Full-Screen Lightbox ── */}
      <PhotoLightbox
        images={filteredImages}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onStep={handleStepLightbox}
      />
    </main>
  );
}
