import { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';
import { certifications } from '../data/content.js';
import * as styles from './Certifications.css.ts';

const PROVIDERS = ['All', ...Array.from(new Set(certifications.map((c) => c.provider)))];

export default function Certifications() {
  const [selectedProvider, setSelectedProvider] = useState('All');

  const indexedCerts = certifications.map((c, idx) => ({
    ...c,
    serial: String(idx + 1).padStart(2, '0'),
  }));

  const visibleCerts =
    selectedProvider === 'All'
      ? indexedCerts
      : indexedCerts.filter((c) => c.provider === selectedProvider);

  return (
    <section
      id="certifications"
      className={styles.certsSection}
      aria-label="Certifications and Credentials"
    >
      <div className={styles.topDividerGlow} aria-hidden="true" />

      <div className={styles.certsContainer}>
        {/* Header & Provider Filter */}
        <Motion.div
          className={styles.headerRow}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        >
          <div className={styles.headerLeft}>
            <span className={styles.eyebrowBadge}>
              <span className={styles.eyebrowDot} aria-hidden="true" />
              LEDGER // CREDENTIALS
            </span>
            <h2 className={styles.sectionTitle}>
              Certifications <span className={styles.titleOutline}>Ledger</span>
            </h2>
          </div>

          <div
            className={styles.providerFilterBar}
            role="group"
            aria-label="Filter certifications by issuer"
          >
            {PROVIDERS.map((provider) => {
              const isActive = selectedProvider === provider;
              return (
                <button
                  key={provider}
                  type="button"
                  onClick={() => setSelectedProvider(provider)}
                  aria-pressed={isActive}
                  className={`${styles.providerChip} ${isActive ? styles.providerChipActive : ''}`}
                >
                  {provider}
                </button>
              );
            })}
          </div>
        </Motion.div>

        {/* Illuminated Credential Spine */}
        <div className={styles.ledgerWrap}>
          <div className={styles.ledgerSpine} aria-hidden="true" />

          {visibleCerts.map((cert, idx) => (
            <Motion.article
              layout
              key={cert.name}
              className={styles.credentialRow}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.04, ease: 'easeOut' }}
            >
              <span className={styles.spineNode} aria-hidden="true" />

              <div className={styles.credBody}>
                <div className={styles.credMetaRow}>
                  <span className={styles.credSerial}>CRED // {cert.serial}</span>
                  <span className={styles.providerPill}>
                    <Award size={12} />
                    {cert.provider}
                  </span>
                </div>

                <h3 className={styles.credTitle}>{cert.name}</h3>
                <p className={styles.credDesc}>{cert.description}</p>
              </div>

              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.verifyLink}
                aria-label={`Verify ${cert.name} credential`}
              >
                <span>Verify Credential</span>
                <ExternalLink size={14} />
              </a>
            </Motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
