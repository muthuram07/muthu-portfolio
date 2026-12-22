import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion as Motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight, Code2, ExternalLink, Globe } from 'lucide-react';
import { projects } from '../data/content.js';
import * as styles from './Projects.css.ts';

const FILTERS = [
  { id: 'all', label: `All (${projects.length})` },
  { id: 'live', label: `Live Apps (${projects.filter((p) => Boolean(p.live)).length})` },
  { id: 'source', label: `Repositories (${projects.filter((p) => !p.live).length})` },
];

function ProjectBlueprintArt({ projectId }) {
  // Unique geometric vector schematic derived cleanly per project ID
  switch (projectId) {
    case 1:
      return (
        <svg viewBox="0 0 320 180" width="84%" height="84%" aria-hidden="true">
          <polyline
            points="24,140 76,105 128,120 182,66 238,82 294,38"
            fill="none"
            stroke="#22d3ee"
            strokeWidth="2"
          />
          <polyline
            points="24,152 84,132 142,138 196,98 252,112 294,84"
            fill="none"
            stroke="#6366f1"
            strokeWidth="1.3"
            strokeDasharray="4 5"
          />
          {[
            [76, 105],
            [182, 66],
            [294, 38],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="5" fill="#050505" stroke="#22d3ee" strokeWidth="2" />
          ))}
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 320 180" width="84%" height="84%" aria-hidden="true">
          {[45, 95, 145].map((y) => (
            <line key={y} x1="30" y1={y} x2="290" y2={y} stroke="rgba(148,163,184,0.18)" strokeWidth="1" />
          ))}
          {[75, 160, 245].map((x) => (
            <line key={x} x1={x} y1="25" x2={x} y2="155" stroke="rgba(148,163,184,0.18)" strokeWidth="1" />
          ))}
          <polygon
            points="110,45 215,55 245,125 140,145 85,105"
            fill="rgba(34,211,238,0.08)"
            stroke="#22d3ee"
            strokeWidth="1.8"
          />
          <circle cx="160" cy="95" r="24" fill="none" stroke="#6366f1" strokeWidth="1.4" strokeDasharray="6 4" />
        </svg>
      );
    case 3:
      return (
        <svg viewBox="0 0 320 180" width="84%" height="84%" aria-hidden="true">
          <rect x="128" y="66" width="64" height="48" rx="8" fill="rgba(99,102,241,0.15)" stroke="#6366f1" strokeWidth="1.8" />
          {[
            [44, 34],
            [240, 34],
            [44, 118],
            [240, 118],
          ].map(([x, y], i) => (
            <g key={i}>
              <line x1={x + 18} y1={y + 14} x2="160" y2="90" stroke="rgba(34,211,238,0.45)" strokeWidth="1.2" strokeDasharray="4 4" />
              <rect x={x} y={y} width="36" height="28" rx="6" fill="#080c16" stroke="#22d3ee" strokeWidth="1.4" />
            </g>
          ))}
        </svg>
      );
    case 4:
      return (
        <svg viewBox="0 0 320 180" width="84%" height="84%" aria-hidden="true">
          <circle cx="160" cy="90" r="56" fill="none" stroke="rgba(99,102,241,0.35)" strokeWidth="1.2" strokeDasharray="8 6" />
          <circle cx="160" cy="90" r="34" fill="rgba(34,211,238,0.08)" stroke="#22d3ee" strokeWidth="1.8" />
          <path d="M135 90 H185 M160 65 V115" stroke="#22d3ee" strokeWidth="1.4" strokeOpacity="0.65" />
          <circle cx="160" cy="90" r="8" fill="#6366f1" />
        </svg>
      );
    case 5:
      return (
        <svg viewBox="0 0 320 180" width="84%" height="84%" aria-hidden="true">
          <circle cx="160" cy="90" r="22" fill="rgba(99,102,241,0.18)" stroke="#22d3ee" strokeWidth="1.8" />
          {[0, 72, 144, 216, 288].map((deg) => {
            const rad = ((deg - 90) * Math.PI) / 180;
            const nx = 160 + Math.cos(rad) * 62;
            const ny = 90 + Math.sin(rad) * 58;
            return (
              <g key={deg}>
                <line x1="160" y1="90" x2={nx} y2={ny} stroke="rgba(34,211,238,0.4)" strokeWidth="1.3" />
                <circle cx={nx} cy={ny} r="10" fill="#080c16" stroke="#6366f1" strokeWidth="1.6" />
              </g>
            );
          })}
        </svg>
      );
    case 6:
      return (
        <svg viewBox="0 0 320 180" width="84%" height="84%" aria-hidden="true">
          <rect x="64" y="34" width="192" height="112" rx="10" fill="none" stroke="rgba(148,163,184,0.3)" strokeWidth="1.2" />
          <circle cx="160" cy="90" r="38" fill="none" stroke="#22d3ee" strokeWidth="1.8" />
          <circle cx="160" cy="90" r="18" fill="rgba(99,102,241,0.16)" stroke="#6366f1" strokeWidth="1.5" />
          <line x1="80" y1="50" x2="100" y2="50" stroke="#22d3ee" strokeWidth="1.5" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 320 180" width="84%" height="84%" aria-hidden="true">
          <path
            d="M45 130 C95 45, 225 135, 275 50"
            fill="none"
            stroke="#22d3ee"
            strokeWidth="2"
          />
          <circle cx="45" cy="130" r="6" fill="#6366f1" />
          <circle cx="160" cy="90" r="16" fill="none" stroke="#6366f1" strokeWidth="1.4" strokeDasharray="4 4" />
          <circle cx="275" cy="50" r="6" fill="#22d3ee" />
        </svg>
      );
  }
}

export default function Projects({ onNavigate }) {
  const [filter, setFilter] = useState('all');
  const [selectedId, setSelectedId] = useState(projects[4]?.id ?? projects[0].id);

  const spotlightRef = useRef(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 140, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 140, damping: 20 });
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);

  const filteredProjects = projects.filter((p) => {
    if (filter === 'live') return Boolean(p.live);
    if (filter === 'source') return !p.live;
    return true;
  });

  const activeProject =
    filteredProjects.find((p) => p.id === selectedId) || filteredProjects[0] || projects[0];

  const handleSpotlightMove = (e) => {
    const el = spotlightRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleSpotlightLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section id="projects" className={styles.projectsSection} aria-label="Projects">
      <div className={styles.projectsContainer}>
        {/* Header & Filter Switcher */}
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
              WORKS // ARCHIVE
            </span>
            <h2 className={styles.sectionTitle}>
              Featured <span className={styles.titleOutline}>Projects</span>
            </h2>
          </div>

          <div className={styles.filterBar} role="tablist" aria-label="Filter projects">
            {FILTERS.map((item) => {
              const isActive = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(item.id)}
                  className={`${styles.filterTab} ${isActive ? styles.filterTabActive : ''}`}
                >
                  {isActive && (
                    <Motion.span
                      layoutId="projects-filter-pill"
                      className={styles.filterActiveBg}
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </Motion.div>

        {/* Featured 3D Spotlight Stage */}
        <Motion.div
          ref={spotlightRef}
          className={styles.spotlightStage}
          onPointerMove={handleSpotlightMove}
          onPointerLeave={handleSpotlightLeave}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <Motion.article
            className={styles.spotlightCard}
            style={{ rotateX, rotateY }}
            aria-live="polite"
          >
            <div className={styles.spotlightGlow} aria-hidden="true" />

            <AnimatePresence mode="wait">
              <Motion.div
                key={activeProject.id}
                className={styles.spotlightGrid}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: 'easeOut' }}
              >
                <div className={styles.blueprintViewport}>
                  <span className={styles.blueprintTag}>
                    PRJ // {String(activeProject.id).padStart(2, '0')}
                  </span>
                  <ProjectBlueprintArt projectId={activeProject.id} />
                  <span className={styles.blueprintStatus}>
                    {activeProject.live ? 'DEPLOYED + SOURCE' : 'SOURCE REPOSITORY'}
                  </span>
                </div>

                <div className={styles.spotlightDetails}>
                  <div className={styles.spotlightMetaRow}>
                    <span className={styles.indexPill}>
                      EXHIBIT {String(activeProject.id).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                    </span>
                    {activeProject.live ? (
                      <span className={styles.liveBadge}>
                        <Globe size={12} />
                        Live Available
                      </span>
                    ) : (
                      <span className={styles.sourceBadge}>
                        <Code2 size={12} />
                        GitHub Source
                      </span>
                    )}
                  </div>

                  <h3 className={styles.spotlightTitle}>{activeProject.name}</h3>
                  <p className={styles.spotlightDesc}>{activeProject.description}</p>

                  <div className={styles.spotlightActions}>
                    {activeProject.live && (
                      <a
                        href={activeProject.live}
                        target={activeProject.live.startsWith('/') ? undefined : '_blank'}
                        rel={activeProject.live.startsWith('/') ? undefined : 'noopener noreferrer'}
                        onClick={
                          activeProject.live.startsWith('/') && onNavigate
                            ? (e) => {
                                e.preventDefault();
                                onNavigate(activeProject.live);
                              }
                            : undefined
                        }
                        className={styles.primaryAction}
                      >
                        <span>{activeProject.live.startsWith('/') ? 'Open Exhibition' : 'Launch Live'}</span>
                        <ExternalLink size={16} />
                      </a>
                    )}
                    <a
                      href={activeProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={activeProject.live ? styles.secondaryAction : styles.primaryAction}
                    >
                      <span>View Project</span>
                      <ArrowUpRight size={17} />
                    </a>
                  </div>
                </div>
              </Motion.div>
            </AnimatePresence>
          </Motion.article>
        </Motion.div>

        {/* Interactive Exhibition Grid */}
        <Motion.div
          layout
          className={styles.deckGrid}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        >
          {filteredProjects.map((project) => {
            const isSelected = project.id === activeProject.id;
            return (
              <Motion.article
                layout
                key={project.id}
                onClick={() => setSelectedId(project.id)}
                className={`${styles.projectCard} ${isSelected ? styles.projectCardSelected : ''}`}
              >
                <div>
                  <div className={styles.cardTopRow}>
                    <span className={styles.cardNumber}>
                      #{String(project.id).padStart(2, '0')}
                    </span>
                    <button
                      type="button"
                      className={styles.inspectBtn}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedId(project.id);
                      }}
                      aria-label={`Inspect ${project.name} in spotlight`}
                    >
                      {isSelected ? 'Spotlighted' : 'Spotlight'}
                    </button>
                  </div>

                  <h3 className={styles.cardTitle}>{project.name}</h3>
                  <p className={styles.cardDesc} style={{ marginTop: '0.65rem' }}>
                    {project.description}
                  </p>
                </div>

                <div className={styles.cardFooter}>
                  <div className={styles.cardLinks}>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.cardTextLink}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <span>View Project</span>
                      <ArrowUpRight size={14} />
                    </a>

                    {project.live && (
                      <a
                        href={project.live}
                        target={project.live.startsWith('/') ? undefined : '_blank'}
                        rel={project.live.startsWith('/') ? undefined : 'noopener noreferrer'}
                        className={styles.cardLiveLink}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (project.live.startsWith('/') && onNavigate) {
                            e.preventDefault();
                            onNavigate(project.live);
                          }
                        }}
                      >
                        <span>{project.live.startsWith('/') ? 'Open' : 'Live'}</span>
                        <ExternalLink size={13} />
                      </a>
                    )}
                  </div>
                </div>
              </Motion.article>
            );
          })}
        </Motion.div>
      </div>
    </section>
  );
}
