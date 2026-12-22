import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion as Motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Code2,
  Compass,
  GraduationCap,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { about } from '../data/content.js';
import * as styles from './About.css.ts';

const ABOUT_CHAPTERS = [
  {
    index: '01',
    category: 'Academic Foundation',
    title: 'Education',
    icon: GraduationCap,
    text: about[0],
    tags: ['B.E. Computer Science', 'SRM Valliammai', 'Software Engineering'],
    accent: 'rgba(34, 211, 238, 0.16)',
    secondary: 'rgba(99, 102, 241, 0.14)',
  },
  {
    index: '02',
    category: 'Core Discipline',
    title: 'Focus',
    icon: Code2,
    text: about[1],
    tags: ['Java', 'Scalable Systems', 'Clean Design'],
    accent: 'rgba(99, 102, 241, 0.18)',
    secondary: 'rgba(34, 211, 238, 0.12)',
  },
  {
    index: '03',
    category: 'Full-Stack Craft',
    title: 'Technical Exposure',
    icon: Sparkles,
    text: about[2],
    tags: ['Microservices', 'JWT Security', 'React'],
    accent: 'rgba(14, 165, 233, 0.18)',
    secondary: 'rgba(99, 102, 241, 0.12)',
  },
  {
    index: '04',
    category: 'Engineering Mindset',
    title: 'Growth',
    icon: BookOpen,
    text: about[3],
    tags: ['Continuous Learning', 'Innovation', 'Impactful Solutions'],
    accent: 'rgba(56, 189, 248, 0.16)',
    secondary: 'rgba(167, 139, 250, 0.12)',
  },
  {
    index: '05',
    category: 'Origin & Heritage',
    title: 'Roots',
    icon: MapPin,
    text: about[4],
    tags: ['Madurai', 'Tamil Nadu', 'Global Outlook'],
    accent: 'rgba(99, 102, 241, 0.16)',
    secondary: 'rgba(45, 212, 191, 0.14)',
  },
  {
    index: '06',
    category: 'Creative Lens',
    title: 'Life Beyond Code',
    icon: Compass,
    text: about[5],
    tags: ['Photography', 'Traveling', 'Cinema'],
    accent: 'rgba(45, 212, 191, 0.16)',
    secondary: 'rgba(56, 189, 248, 0.14)',
  },
];

export default function About() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prismRef = useRef(null);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 150, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 150, damping: 20 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [8, -8]);

  const activeChapter = ABOUT_CHAPTERS[activeIndex];
  const ActiveIcon = activeChapter.icon;

  const handlePrismMove = (e) => {
    const el = prismRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePrismLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const stepChapter = (delta) => {
    setActiveIndex((prev) => (prev + delta + ABOUT_CHAPTERS.length) % ABOUT_CHAPTERS.length);
  };

  return (
    <section id="about" className={styles.aboutSection} aria-label="About Muthuraman">
      <div className={styles.topDividerGlow} aria-hidden="true" />

      <div className={styles.aboutContainer}>
        {/* Editorial Section Header */}
        <Motion.div
          className={styles.headerBlock}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        >
          <div className={styles.headerLeft}>
            <span className={styles.eyebrowBadge}>
              <span className={styles.eyebrowDot} aria-hidden="true" />
              02 // Identity & Narrative
            </span>
            <h2 className={styles.sectionTitle}>
              Engineering with{' '}
              <span className={styles.titleAccentStroke}>Perspective</span>
            </h2>
          </div>

          <div className={styles.headerMeta}>
            <span>MADURAI → GLOBAL</span>
            <span className={styles.tamilAccent} aria-hidden="true">
              மதுரை
            </span>
          </div>
        </Motion.div>

        {/* Split Interactive Chronicle */}
        <div className={styles.storyGrid}>
          {/* Left: 3D Tilt Focal Story Prism */}
          <Motion.div
            ref={prismRef}
            className={styles.prismStage}
            onPointerMove={handlePrismMove}
            onPointerLeave={handlePrismLeave}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <Motion.article
              className={styles.prismCard}
              style={{ rotateX, rotateY }}
              aria-live="polite"
            >
              <div
                className={styles.prismGlow}
                style={{
                  background: `radial-gradient(circle at 20% 15%, ${activeChapter.accent} 0%, ${activeChapter.secondary} 45%, transparent 75%)`,
                }}
                aria-hidden="true"
              />

              {/* Rotating precision coordinate reticle */}
              <svg
                viewBox="0 0 200 200"
                className={styles.prismReticleWrap}
                aria-hidden="true"
              >
                <circle
                  cx="100"
                  cy="100"
                  r="88"
                  fill="none"
                  stroke="rgba(34, 211, 238, 0.35)"
                  strokeWidth="1"
                  strokeDasharray="16 10 4 10"
                />
                <circle
                  cx="100"
                  cy="100"
                  r="64"
                  fill="none"
                  stroke="rgba(99, 102, 241, 0.4)"
                  strokeWidth="1"
                  strokeDasharray="6 8"
                />
                <line x1="100" y1="4" x2="100" y2="24" stroke="#22d3ee" strokeWidth="1.2" />
                <line x1="100" y1="176" x2="100" y2="196" stroke="#22d3ee" strokeWidth="1.2" />
                <line x1="4" y1="100" x2="24" y2="100" stroke="#6366f1" strokeWidth="1.2" />
                <line x1="176" y1="100" x2="196" y2="100" stroke="#6366f1" strokeWidth="1.2" />
              </svg>

              <div className={styles.prismTopRow}>
                <div className={styles.prismIconShell}>
                  <ActiveIcon size={24} />
                </div>
                <span className={styles.prismIndexBadge}>
                  Chapter {activeChapter.index} / 06
                </span>
              </div>

              <AnimatePresence mode="wait">
                <Motion.div
                  key={activeChapter.index}
                  className={styles.prismBody}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: 'easeOut' }}
                >
                  <span className={styles.prismCategory}>{activeChapter.category}</span>
                  <h3 className={styles.prismHeading}>{activeChapter.title}</h3>
                  <p className={styles.prismText}>{activeChapter.text}</p>
                </Motion.div>
              </AnimatePresence>

              <div className={styles.prismFooter}>
                <div className={styles.prismTags}>
                  {activeChapter.tags.map((tag) => (
                    <span key={tag} className={styles.prismTag}>
                      {tag}
                    </span>
                  ))}
                </div>

                <div className={styles.prismControls}>
                  <button
                    type="button"
                    className={styles.navStepButton}
                    onClick={() => stepChapter(-1)}
                    aria-label="Previous story chapter"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    className={styles.navStepButton}
                    onClick={() => stepChapter(1)}
                    aria-label="Next story chapter"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </Motion.article>
          </Motion.div>

          {/* Right: 6 Interactive Architectural Narrative Tracks */}
          <Motion.div
            className={styles.trackList}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          >
            {ABOUT_CHAPTERS.map((chapter, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={chapter.title}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  aria-pressed={isActive}
                  className={`${styles.trackButton} ${isActive ? styles.trackButtonActive : ''}`}
                >
                  {isActive && (
                    <Motion.span
                      layoutId="about-active-track-bar"
                      className={styles.trackActiveBar}
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}

                  <span
                    className={`${styles.trackNumber} ${isActive ? styles.trackNumberActive : ''}`}
                  >
                    {chapter.index}
                  </span>

                  <div className={styles.trackContent}>
                    <span className={styles.trackTitle}>{chapter.title}</span>
                    <p className={styles.trackText}>{chapter.text}</p>
                  </div>

                  <span
                    className={`${styles.trackChevron} ${isActive ? styles.trackChevronActive : ''}`}
                    aria-hidden="true"
                  >
                    <ChevronRight size={18} />
                  </span>
                </button>
              );
            })}
          </Motion.div>
        </div>
      </div>
    </section>
  );
}
