import { useState } from 'react';
import { motion as Motion, useSpring, useTransform } from 'framer-motion';
import * as styles from '../../sections/HeroSection.css.ts';

const MODE_LABELS = {
  systems: {
    code: 'SYS // 01',
    readout: 'SPRING · MICROSERVICES',
    accent: '#6366f1',
    secondary: '#22d3ee',
  },
  interfaces: {
    code: 'UI // 02',
    readout: 'REACT · MOTION SYSTEMS',
    accent: '#22d3ee',
    secondary: '#818cf8',
  },
  perspective: {
    code: 'OPT // 03',
    readout: 'MADURAI · VISUAL CRAFT',
    accent: '#38bdf8',
    secondary: '#a78bfa',
  },
};

const TICK_ANGLES = Array.from({ length: 72 }, (_, idx) => idx * 5);

const SATELLITE_NODES = [
  { label: 'Java · Spring Boot', className: styles.nodeTopLeft, delay: 0.4 },
  { label: 'Microservices · JWT', className: styles.nodeMidRight, delay: 0.55 },
  { label: 'React · Azure', className: styles.nodeBottomLeft, delay: 0.7 },
];

export default function HeroOrbitalCore({
  mouseX,
  mouseY,
  activeMode = 'systems',
  onTriggerPulse,
}) {
  const [isLocked, setIsLocked] = useState(false);
  const [azimuth, setAzimuth] = useState(42);

  // Smooth spring physics driven by parent normalized mouse [-0.5, 0.5]
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20, mass: 0.6 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20, mass: 0.6 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-16, 16]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [14, -14]);

  const innerShiftX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const innerShiftY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);

  const meta = MODE_LABELS[activeMode] || MODE_LABELS.systems;

  const handleActivate = () => {
    setIsLocked((prev) => !prev);
    setAzimuth((prev) => (prev + 45) % 360);
    if (onTriggerPulse) onTriggerPulse();
  };

  return (
    <Motion.div
      className={styles.orbitalStage}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
    >
      <Motion.div
        className={styles.orbitalAssembly}
        style={{ rotateX, rotateY }}
        role="button"
        tabIndex={0}
        aria-label={`Interactive 3D architectural core — ${meta.readout}. Press Enter or click to cycle lens mode.`}
        onClick={handleActivate}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleActivate();
          }
        }}
        onHoverStart={() => setIsLocked(true)}
        onHoverEnd={() => setIsLocked(false)}
        whileTap={{ scale: 0.97 }}
      >
        {/* Depth Layer -1: Atmospheric Dual-Chromatic Aura */}
        <div
          className={styles.orbitalAura}
          style={{
            background: `radial-gradient(circle at 42% 38%, ${meta.secondary}26 0%, ${meta.accent}1f 42%, transparent 72%)`,
          }}
        />

        {/* Depth Layer 0: Calibrated Outer Azimuth Dial */}
        <Motion.div
          className={styles.layerDial}
          animate={{ rotate: 360 }}
          transition={{ duration: 64, repeat: Infinity, ease: 'linear' }}
        >
          <svg
            viewBox="0 0 360 360"
            className={styles.dialSvg}
            aria-hidden="true"
          >
            <circle
              cx="180"
              cy="180"
              r="168"
              fill="none"
              stroke="rgba(148, 163, 184, 0.16)"
              strokeWidth="1"
              strokeDasharray="3 6"
            />
            <circle
              cx="180"
              cy="180"
              r="152"
              fill="none"
              stroke="rgba(34, 211, 238, 0.22)"
              strokeWidth="1"
              strokeDasharray="48 14 8 14"
            />
            {TICK_ANGLES.map((deg) => {
              const isMajor = deg % 45 === 0;
              const r1 = isMajor ? 156 : 162;
              const r2 = 168;
              const rad = (deg * Math.PI) / 180;
              const x1 = 180 + Math.cos(rad) * r1;
              const y1 = 180 + Math.sin(rad) * r1;
              const x2 = 180 + Math.cos(rad) * r2;
              const y2 = 180 + Math.sin(rad) * r2;
              return (
                <line
                  key={deg}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={
                    isMajor
                      ? 'rgba(34, 211, 238, 0.65)'
                      : 'rgba(148, 163, 184, 0.24)'
                  }
                  strokeWidth={isMajor ? '1.5' : '0.8'}
                />
              );
            })}
          </svg>
        </Motion.div>

        {/* Depth Layer 1: Intersecting 3D Tilted Orbital Gyroscope Rings */}
        <div className={styles.gyroPlaneOne}>
          <Motion.div
            className={styles.gyroRingOne}
            animate={{ rotateZ: 360 }}
            transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            style={{
              borderColor: `${meta.accent}55`,
            }}
          >
            <span
              className={styles.orbitalSatellite}
              style={{
                background: meta.secondary,
                boxShadow: `0 0 14px ${meta.secondary}`,
              }}
            />
          </Motion.div>
        </div>

        <div className={styles.gyroPlaneTwo}>
          <Motion.div
            className={styles.gyroRingTwo}
            animate={{ rotateZ: -360 }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            style={{
              borderColor: `${meta.secondary}4d`,
            }}
          >
            <span
              className={styles.orbitalSatelliteAlt}
              style={{
                background: meta.accent,
                boxShadow: `0 0 14px ${meta.accent}`,
              }}
            />
          </Motion.div>
        </div>

        {/* Depth Layer 2: Precision Optical Aperture & Monogram Core */}
        <Motion.div
          className={styles.apertureFrame}
          animate={{
            scale: isLocked ? 0.94 : 1,
            rotate: isLocked ? 15 : 0,
          }}
          transition={{ type: 'spring', stiffness: 220, damping: 20 }}
        >
          <svg viewBox="0 0 220 220" className={styles.apertureSvg} aria-hidden="true">
            <defs>
              <linearGradient id="corePrismGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={meta.secondary} stopOpacity="0.95" />
                <stop offset="100%" stopColor={meta.accent} stopOpacity="0.95" />
              </linearGradient>
            </defs>

            {/* Counter-rotating dashed precision bracket */}
            <circle
              cx="110"
              cy="110"
              r="96"
              fill="none"
              stroke="url(#corePrismGrad)"
              strokeWidth="1.2"
              strokeOpacity="0.5"
              strokeDasharray="28 16 6 16"
            />

            {/* Six geometric aperture arcs */}
            {[0, 60, 120, 180, 240, 300].map((angle) => (
              <g key={angle} transform={`rotate(${angle} 110 110)`}>
                <path
                  d="M 110 26 A 84 84 0 0 1 168 49"
                  fill="none"
                  stroke={isLocked ? meta.secondary : 'rgba(255,255,255,0.22)'}
                  strokeWidth={isLocked ? '2' : '1.3'}
                  strokeLinecap="round"
                />
              </g>
            ))}

            {/* Reticle crosshairs */}
            <line x1="110" y1="8" x2="110" y2="24" stroke={meta.secondary} strokeWidth="1.2" strokeOpacity="0.7" />
            <line x1="110" y1="196" x2="110" y2="212" stroke={meta.secondary} strokeWidth="1.2" strokeOpacity="0.7" />
            <line x1="8" y1="110" x2="24" y2="110" stroke={meta.accent} strokeWidth="1.2" strokeOpacity="0.7" />
            <line x1="196" y1="110" x2="212" y2="110" stroke={meta.accent} strokeWidth="1.2" strokeOpacity="0.7" />
          </svg>

          {/* Deep Obsidian Prism Core with parallax inner emblem */}
          <Motion.div
            className={styles.obsidianCore}
            style={{
              x: innerShiftX,
              y: innerShiftY,
              borderColor: isLocked ? `${meta.secondary}88` : 'rgba(148, 163, 184, 0.22)',
              boxShadow: isLocked
                ? `inset 0 0 32px ${meta.secondary}2e, 0 0 42px ${meta.accent}33`
                : `inset 0 0 26px ${meta.accent}22, 0 20px 50px rgba(0, 0, 0, 0.65)`,
            }}
          >
            {/* Subtle cultural Tamil glyph watermark */}
            <span className={styles.tamilWatermark} aria-hidden="true">
              மு
            </span>

            {/* Crisp vector geometric MS / Prism mark */}
            <svg
              viewBox="0 0 80 80"
              className={styles.prismMark}
              aria-hidden="true"
            >
              <polygon
                points="40,10 68,26 68,54 40,70 12,54 12,26"
                fill="none"
                stroke="url(#corePrismGrad)"
                strokeWidth="1.6"
              />
              <polyline
                points="22,50 22,29 40,43 58,29 58,50"
                fill="none"
                stroke="#ffffff"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="40" cy="56" r="2.2" fill={meta.secondary} />
            </svg>

            <span className={styles.coreCode}>{meta.code}</span>
          </Motion.div>
        </Motion.div>

        {/* Depth Layer 3: Floating Spatial Stack Anchors */}
        {SATELLITE_NODES.map((node) => (
          <Motion.div
            key={node.label}
            className={`${styles.floatingNode} ${node.className}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.65, delay: node.delay, ease: 'easeOut' }}
          >
            <span
              className={styles.nodeDot}
              style={{ background: meta.secondary }}
            />
            <span>{node.label}</span>
          </Motion.div>
        ))}

        {/* Bottom Telemetry Readout */}
        <div className={styles.telemetryBar}>
          <span className={styles.telemetryDot} style={{ background: meta.secondary }} />
          <span>{meta.readout}</span>
          <span className={styles.telemetryDivider}>·</span>
          <span>AZ {String(azimuth).padStart(3, '0')}°</span>
        </div>
      </Motion.div>
    </Motion.div>
  );
}
