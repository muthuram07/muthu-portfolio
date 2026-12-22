import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { contact } from '../data/content.js';
import * as styles from './Footer.css.ts';

const NAV_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
  { path: '/photography', label: 'Photography' },
];

const SOCIAL_LINKS = [
  { label: 'GitHub', href: contact.github },
  { label: 'LinkedIn', href: contact.linkedin },
  { label: 'Instagram', href: contact.instagram },
  { label: 'Email', href: contact.email },
];

export default function Footer({ onNavigate }) {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className={styles.footerRoot}>
      <div className={styles.topHorizonLine} aria-hidden="true" />
      <div className={styles.watermarkLayer} aria-hidden="true">
        MUTHURAMAN
      </div>

      <div className={styles.footerContainer}>
        <div className={styles.footerGrid}>
          {/* Brand Signature */}
          <div className={styles.brandColumn}>
            <div className={styles.brandRow}>
              <span className={styles.brandEmblem} aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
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
              <span className={styles.brandTitle}>Muthuraman Saravanan</span>
            </div>

            <p className={styles.brandTagline}>
              Java &amp; Full-Stack Software Developer crafting reliable microservices,
              cloud foundations, and clean interactive web experiences.
            </p>

            <span className={styles.tamilOutro} aria-hidden="true">
              நன்றி · Madurai, Tamil Nadu
            </span>
          </div>

          {/* Navigation Index */}
          <div>
            <h3 className={styles.columnHeading}>01 // Navigation</h3>
            <div className={styles.navGrid}>
              {NAV_LINKS.map((item) => (
                <a
                  key={item.id || item.path}
                  href={item.path || `#${item.id}`}
                  className={styles.footerLink}
                  onClick={(e) => {
                    e.preventDefault();
                    if (item.path && onNavigate) {
                      onNavigate(item.path);
                    } else if (item.id) {
                      scrollToSection(item.id);
                    }
                  }}
                >
                  <span>{item.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Connect & Return to Orbit */}
          <div className={styles.connectColumn}>
            <h3 className={styles.columnHeading}>02 // Connect</h3>
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith('mailto:') ? undefined : '_blank'}
                rel={social.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                className={styles.footerLink}
              >
                <span>{social.label}</span>
                <ArrowUpRight size={14} />
              </a>
            ))}

            <button
              type="button"
              className={styles.backToTopBtn}
              onClick={() => scrollToSection('hero')}
              aria-label="Back to top of page"
            >
              <span>Back to Top</span>
              <ArrowUp size={14} />
            </button>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <span>© 2025 Muthu Raman — All Rights Reserved.</span>
          <span>9.9252° N · 78.1198° E · Built with React &amp; Motion</span>
        </div>
      </div>
    </footer>
  );
}
