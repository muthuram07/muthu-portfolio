import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion as Motion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { Aperture, ArrowUpRight, Menu, X } from 'lucide-react';
import * as styles from './TopNav.css.ts';

const SECTION_LINKS = [
  { id: 'projects', label: 'Projects', index: '01' },
  { id: 'skills', label: 'Skills', index: '02' },
  { id: 'certifications', label: 'Certifications', index: '03' },
  { id: 'about', label: 'About', index: '04' },
  { id: 'contact', label: 'Contact', index: '05' },
];

const EXTERNAL_LINKS = [
  {
    label: 'Resume',
    href: 'https://drive.google.com/file/d/10o0OAMmTLDV5Nuj27DjlviyJvRFMJeue/view?usp=sharing',
  },
];

export default function TopNav({ currentRoute = '/', onNavigate }) {
  const isPhotography = currentRoute === '/photography';
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    return scrollY.on('change', (latest) => {
      setIsScrolled(latest > 40);
    });
  }, [scrollY]);

  useEffect(() => {
    if (isPhotography) return undefined;

    const sectionIds = ['hero', ...SECTION_LINKS.map((item) => item.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -48% 0px', threshold: 0.01 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isPhotography]);

  useEffect(() => {
    if (!isMobileMenuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMobileMenuOpen]);

  const handleSectionNav = (id) => {
    setIsMobileMenuOpen(false);
    if (isPhotography && onNavigate) {
      onNavigate('/', id);
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handlePhotographyNav = () => {
    setIsMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate('/photography');
    }
  };

  return (
    <>
      <header
        className={`${styles.navWrapper} ${isScrolled || isPhotography ? styles.navWrapperScrolled : ''}`}
      >
        <nav
          aria-label="Primary navigation"
          className={`${styles.navShell} ${isScrolled || isPhotography ? styles.navShellScrolled : ''}`}
        >
          {/* Geometric MS Emblem + Monogram */}
          <a
            href="/"
            className={styles.brandLink}
            onClick={(e) => {
              e.preventDefault();
              handleSectionNav('hero');
            }}
            aria-label="Muthuraman Saravanan — Portfolio home"
          >
            <span className={styles.brandMark} aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <polygon
                  points="12,2 21,7 21,17 12,22 3,17 3,7"
                  stroke="#22d3ee"
                  strokeWidth="1.6"
                />
                <polyline
                  points="7,15 7,9 12,13 17,9 17,15"
                  stroke="#ffffff"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span>MS</span>
            <span className={styles.brandCode}>
              {isPhotography ? '// PHOTOGRAPHY' : '// PORTFOLIO'}
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className={styles.desktopNavGroup}>
            <ul className={styles.navList}>
              {SECTION_LINKS.map((item) => {
                const isActive = !isPhotography && activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`/#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleSectionNav(item.id);
                      }}
                      className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
                    >
                      {item.label}
                      {isActive && (
                        <Motion.span
                          layoutId="nav-active-pill"
                          className={styles.navActivePill}
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        />
                      )}
                    </a>
                  </li>
                );
              })}

              <li>
                <a
                  href="/photography"
                  onClick={(e) => {
                    e.preventDefault();
                    handlePhotographyNav();
                  }}
                  aria-current={isPhotography ? 'page' : undefined}
                  className={`${styles.photoNavLink} ${isPhotography ? styles.navLinkActive : ''}`}
                >
                  <Aperture size={14} style={{ color: isPhotography ? '#22d3ee' : '#94a3b8' }} />
                  <span>Photography</span>
                  {isPhotography && (
                    <Motion.span
                      layoutId="nav-active-pill"
                      className={styles.navActivePill}
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </a>
              </li>
            </ul>

            <div className={styles.externalGroup}>
              {EXTERNAL_LINKS.map((ext) => (
                <a
                  key={ext.label}
                  href={ext.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.externalLink}
                >
                  <span>{ext.label}</span>
                  <ArrowUpRight size={13} />
                </a>
              ))}
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className={styles.hamburgerButton}
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={isMobileMenuOpen}
          >
            <Menu size={20} />
          </button>

          {/* Scroll Progress Hairline (shown on scrollable portfolio page) */}
          {!isPhotography && (
            <div className={styles.scrollProgressTrack} aria-hidden="true">
              <Motion.div
                className={styles.scrollProgressBar}
                style={{ scaleX: smoothProgress }}
              />
            </div>
          )}
        </nav>
      </header>

      {/* Mobile Fullscreen Architectural Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <Motion.div
            className={styles.mobileOverlay}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
          >
            <div className={styles.mobileHeader}>
              <a
                href="/"
                className={styles.brandLink}
                onClick={(e) => {
                  e.preventDefault();
                  handleSectionNav('hero');
                }}
              >
                <span className={styles.brandMark} aria-hidden="true">
                  MS
                </span>
                <span>Muthuraman S</span>
              </a>

              <button
                type="button"
                className={styles.hamburgerButton}
                style={{ display: 'inline-flex' }}
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Close navigation menu"
              >
                <X size={20} />
              </button>
            </div>

            <ul className={styles.mobileList}>
              {SECTION_LINKS.map((item, idx) => (
                <Motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + idx * 0.05, duration: 0.25 }}
                >
                  <a
                    href={`/#${item.id}`}
                    className={styles.mobileItemLink}
                    onClick={(e) => {
                      e.preventDefault();
                      handleSectionNav(item.id);
                    }}
                  >
                    <span>
                      <span className={styles.mobileItemIndex}>{item.index}</span>
                      {item.label}
                    </span>
                    <ArrowUpRight size={18} style={{ color: '#94a3b8' }} />
                  </a>
                </Motion.li>
              ))}

              <Motion.li
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 + SECTION_LINKS.length * 0.05, duration: 0.25 }}
              >
                <a
                  href="/photography"
                  className={styles.mobileItemLink}
                  style={isPhotography ? { color: '#22d3ee' } : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handlePhotographyNav();
                  }}
                >
                  <span>
                    <span className={styles.mobileItemIndex}>06</span>
                    Photography
                  </span>
                  <Aperture size={18} style={{ color: '#22d3ee' }} />
                </a>
              </Motion.li>
            </ul>

            <div className={styles.mobileExternalRow}>
              {EXTERNAL_LINKS.map((ext) => (
                <a
                  key={ext.label}
                  href={ext.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.externalLink}
                  style={{ justifyContent: 'center', padding: '0.85rem', gridColumn: '1 / -1' }}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span>{ext.label}</span>
                  <ArrowUpRight size={15} />
                </a>
              ))}
            </div>
          </Motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
