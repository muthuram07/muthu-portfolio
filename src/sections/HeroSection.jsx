import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion as Motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowRight, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import HeroFieldCanvas from '../components/hero/HeroFieldCanvas.jsx';
import HeroOrbitalCore from '../components/hero/HeroOrbitalCore.jsx';
import { contact } from '../data/content.js';
import * as styles from './HeroSection.css.ts';

const LENS_MODES = [
  {
    id: 'systems',
    index: '01',
    label: 'Systems',
    statement:
      'Architecting scalable Java & Spring Boot applications, JWT-secured microservices, and reliable cloud foundations on Microsoft Azure.',
  },
  {
    id: 'interfaces',
    index: '02',
    label: 'Interfaces',
    statement:
      'Crafting clean, responsive React web experiences where precision engineering meets fluid motion and intuitive interaction.',
  },
  {
    id: 'perspective',
    index: '03',
    label: 'Perspective',
    statement:
      'Computer Science graduate from Madurai, Tamil Nadu — blending software craftsmanship with photography, travel, and visual storytelling.',
  },
];

function MagneticButton({ href, onClick, className, children }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18 });
  const springY = useSpring(y, { stiffness: 260, damping: 18 });

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const offsetX = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
    const offsetY = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    x.set(offsetX);
    y.set(offsetY);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <Motion.a
      ref={ref}
      href={href}
      onClick={onClick}
      className={className}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      whileTap={{ scale: 0.97 }}
    >
      {children}
    </Motion.a>
  );
}

export default function HeroSection() {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [userInteracted, setUserInteracted] = useState(false);

  // Normalized pointer [-0.5, 0.5] across the hero stage
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Scroll-driven depth recede as visitor transitions into #projects
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.22]);

  const activeMode = LENS_MODES[activeIndex];

  // Gentle auto-cycle until user selects a mode or interacts
  useEffect(() => {
    if (userInteracted) return undefined;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % LENS_MODES.length);
    }, 5800);

    return () => window.clearInterval(timer);
  }, [userInteracted]);

  const handlePointerMove = (e) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleSelectMode = (index) => {
    setUserInteracted(true);
    setActiveIndex(index);
  };

  const handleCycleFromCore = () => {
    setUserInteracted(true);
    setActiveIndex((prev) => (prev + 1) % LENS_MODES.length);
  };

  const scrollToProjects = (e) => {
    e.preventDefault();
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className={styles.heroSection}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label="Introduction"
    >
      {/* Interactive Harmonic Field & Coordinate Matrix Canvas */}
      <HeroFieldCanvas activeMode={activeMode.id} containerRef={sectionRef} />

      <Motion.div
        className={styles.heroContainer}
        style={{ y: contentY, opacity: contentOpacity }}
      >
        <div className={styles.heroGrid}>
          {/* ── Editorial Identity & Interactive Narrative Column ── */}
          <div className={styles.editorialColumn}>
            <Motion.div
              className={styles.eyebrowRow}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
            >
              <span className={styles.coordBadge}>
                <span className={styles.beaconDot} aria-hidden="true" />
                9.9252° N · 78.1198° E · Madurai
              </span>
              <span className={styles.tamilSignature} aria-hidden="true">
                முத்துராமன்
              </span>
            </Motion.div>

            <Motion.div
              className={styles.headlineWrap}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <h1 className={styles.heroTitle}>
                <span className={styles.titlePrimary}>Muthuraman</span>
                <span className={styles.titleOutline}>Saravanan</span>
              </h1>
              <div className={styles.roleSignature}>
                <span className={styles.roleIndex}>[ 00 ]</span>
                <span>Java Developer · Software Engineer · Creative Technologist</span>
              </div>
            </Motion.div>

            {/* Interactive Mode Switcher */}
            <Motion.div
              className={styles.lensContainer}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22, ease: 'easeOut' }}
            >
              <div
                className={styles.lensTabList}
                role="tablist"
                aria-label="Engineering focus areas"
              >
                {LENS_MODES.map((mode, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleSelectMode(idx)}
                      className={`${styles.lensTab} ${isActive ? styles.lensTabActive : ''}`}
                    >
                      <span>
                        {mode.index} / {mode.label}
                      </span>
                      {isActive && (
                        <Motion.span
                          layoutId="hero-lens-underline"
                          className={styles.lensTabIndicator}
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className={styles.lensStatementWrap} role="tabpanel">
                <AnimatePresence mode="wait">
                  <Motion.p
                    key={activeMode.id}
                    className={styles.lensStatement}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: 'easeOut' }}
                  >
                    {activeMode.statement}
                  </Motion.p>
                </AnimatePresence>
              </div>
            </Motion.div>

            {/* Actions & Direct Social Channels */}
            <Motion.div
              className={styles.ctaRow}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.34, ease: 'easeOut' }}
            >
              <MagneticButton
                href="#projects"
                onClick={scrollToProjects}
                className={styles.primaryCta}
              >
                <span>Explore Projects</span>
                <ArrowRight size={17} />
              </MagneticButton>

              <a
                href={contact.resume}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.secondaryCta}
              >
                <span>Resume</span>
                <ArrowUpRight size={16} />
              </a>

              <div className={styles.socialGroup}>
                {[
                  { href: contact.github, label: 'GitHub', icon: Github },
                  { href: contact.linkedin, label: 'LinkedIn', icon: Linkedin },
                  { href: contact.email, label: 'Email', icon: Mail },
                ].map((item) => {
                  const SocialIcon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.href.startsWith('mailto:') ? undefined : '_blank'}
                      rel={item.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                      aria-label={item.label}
                      className={styles.socialIconLink}
                    >
                      <SocialIcon size={18} />
                    </a>
                  );
                })}
              </div>
            </Motion.div>
          </div>

          {/* ── Interactive 3D Kinetic Orbital Prism Core ── */}
          <HeroOrbitalCore
            mouseX={mouseX}
            mouseY={mouseY}
            activeMode={activeMode.id}
            onTriggerPulse={handleCycleFromCore}
          />
        </div>
      </Motion.div>

      {/* Scroll Cue */}
      <a
        href="#projects"
        onClick={scrollToProjects}
        className={styles.scrollCue}
        aria-label="Scroll to projects"
      >
        <span>Scroll</span>
        <span className={styles.scrollTrack} aria-hidden="true">
          <span className={styles.scrollBeam} />
        </span>
      </a>

      {/* Seamless Obsidian Blend into Projects Section */}
      <div className={styles.horizonMask} aria-hidden="true" />
    </section>
  );
}
