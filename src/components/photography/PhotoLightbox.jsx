import { useEffect, useRef } from 'react';
import { AnimatePresence, motion as Motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import * as styles from './PhotoLightbox.css.ts';

export default function PhotoLightbox({ images, activeIndex, onClose, onStep }) {
  const touchStartXRef = useRef(null);
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < images.length;
  const current = isOpen ? images[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      else if (event.key === 'ArrowLeft') onStep(-1);
      else if (event.key === 'ArrowRight') onStep(1);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onStep]);

  const handleTouchStart = (event) => {
    if (event.touches.length === 1) {
      touchStartXRef.current = event.touches[0].clientX;
    }
  };

  const handleTouchEnd = (event) => {
    if (touchStartXRef.current === null || event.changedTouches.length === 0) return;
    const dx = event.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(dx) > 48) {
      onStep(dx > 0 ? -1 : 1);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && current && (
        <Motion.div
          className={styles.backdrop}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: 'easeOut' }}
          role="dialog"
          aria-modal="true"
          aria-label={`Photograph inspection: ${current.title}`}
          onClick={onClose}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className={styles.topBar} onClick={(e) => e.stopPropagation()}>
            <div className={styles.telemetryMeta}>
              <span className={styles.indexBadge}>
                FRAME {String(activeIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
              </span>
              {current.collection && (
                <span className={styles.collectionBadge}>{current.collection}</span>
              )}
              {current.width && current.height && (
                <span className={styles.captionHint}>
                  {current.width} × {current.height}px
                </span>
              )}
            </div>

            <button
              type="button"
              className={styles.closeBtn}
              onClick={onClose}
              aria-label="Close photograph inspection"
            >
              <X size={20} />
            </button>
          </div>

          <div className={styles.stage} onClick={(e) => e.stopPropagation()}>
            {images.length > 1 && (
              <button
                type="button"
                className={`${styles.navArrow} ${styles.navPrev}`}
                onClick={() => onStep(-1)}
                aria-label="Previous photograph"
              >
                <ChevronLeft size={22} />
              </button>
            )}

            <AnimatePresence mode="wait">
              <Motion.div
                key={current.id}
                className={styles.frameShell}
                initial={{ opacity: 0, scale: 0.96, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, y: -8 }}
                transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              >
                <img
                  src={current.fullSrc || current.src}
                  alt={current.alt}
                  className={styles.photoImg}
                  draggable={false}
                />
              </Motion.div>
            </AnimatePresence>

            {images.length > 1 && (
              <button
                type="button"
                className={`${styles.navArrow} ${styles.navNext}`}
                onClick={() => onStep(1)}
                aria-label="Next photograph"
              >
                <ChevronRight size={22} />
              </button>
            )}
          </div>

          <div className={styles.bottomBar} onClick={(e) => e.stopPropagation()}>
            <h2 className={styles.photoTitle}>{current.title}</h2>
            <span className={styles.captionHint}>
              ← / → STEP · SWIPE · ESC TO RETURN
            </span>
          </div>
        </Motion.div>
      )}
    </AnimatePresence>
  );
}
