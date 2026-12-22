import { useState } from 'react';
import { AnimatePresence, motion as Motion } from 'framer-motion';
import {
  Camera,
  Cloud,
  Code2,
  Cpu,
  Database,
  Layers,
  Package,
  ShieldCheck,
} from 'lucide-react';
import { skills } from '../data/content.js';
import * as styles from './Skills.css.ts';

const SKILL_META = {
  'Microsoft Azure Fundamentals': {
    domain: 'cloud',
    domainLabel: 'Cloud & Security',
    shortLabel: 'Azure Core',
    icon: ShieldCheck,
  },
  'Java Development': {
    domain: 'backend',
    domainLabel: 'Backend & Build',
    shortLabel: 'Java',
    icon: Code2,
  },
  React: {
    domain: 'frontend',
    domainLabel: 'Frontend & Craft',
    shortLabel: 'React',
    icon: Layers,
  },
  'Cloud Computing (Azure)': {
    domain: 'cloud',
    domainLabel: 'Cloud & Security',
    shortLabel: 'Azure Cloud',
    icon: Cloud,
  },
  Spring: {
    domain: 'backend',
    domainLabel: 'Backend & Build',
    shortLabel: 'Spring',
    icon: Cpu,
  },
  Hibernate: {
    domain: 'backend',
    domainLabel: 'Backend & Build',
    shortLabel: 'Hibernate',
    icon: Database,
  },
  Maven: {
    domain: 'backend',
    domainLabel: 'Backend & Build',
    shortLabel: 'Maven',
    icon: Package,
  },
  Photography: {
    domain: 'frontend',
    domainLabel: 'Frontend & Craft',
    shortLabel: 'Optics',
    icon: Camera,
  },
};

const DOMAIN_TABS = [
  { id: 'all', label: 'All Capabilities' },
  { id: 'backend', label: 'Backend & Build' },
  { id: 'cloud', label: 'Cloud & Azure' },
  { id: 'frontend', label: 'Frontend & Craft' },
];

const ENRICHED_SKILLS = skills.map((item, idx) => ({
  ...item,
  id: idx,
  ...(SKILL_META[item.name] || {
    domain: 'backend',
    domainLabel: 'Engineering',
    shortLabel: item.name,
    icon: Code2,
  }),
}));

export default function Skills() {
  const [activeDomain, setActiveDomain] = useState('all');
  const [selectedSkillId, setSelectedSkillId] = useState(1); // Default focus: Java Development

  const filteredSkills = ENRICHED_SKILLS.filter((skill) =>
    activeDomain === 'all' ? true : skill.domain === activeDomain
  );

  const focusedSkill =
    filteredSkills.find((s) => s.id === selectedSkillId) || filteredSkills[0] || ENRICHED_SKILLS[0];

  return (
    <section id="skills" className={styles.skillsSection} aria-label="Technical Skills">
      <div className={styles.topDividerGlow} aria-hidden="true" />

      <div className={styles.skillsContainer}>
        {/* Editorial Header & Domain Switcher */}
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
              STACK // CAPABILITIES
            </span>
            <h2 className={styles.sectionTitle}>
              Capability <span className={styles.titleOutline}>Constellation</span>
            </h2>
          </div>

          <div className={styles.domainTabs} role="tablist" aria-label="Skill categories">
            {DOMAIN_TABS.map((tab) => {
              const isActive = activeDomain === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveDomain(tab.id)}
                  className={`${styles.domainTab} ${isActive ? styles.domainTabActive : ''}`}
                >
                  {isActive && (
                    <Motion.span
                      layoutId="skills-domain-pill"
                      className={styles.domainTabBg}
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </Motion.div>

        {/* Constellation Radar + Capability Matrix */}
        <div className={styles.skillsGrid}>
          {/* Left: Interactive Capability Constellation */}
          <Motion.div
            className={styles.constellationPanel}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className={styles.constellationHeader}>
              <span className={styles.monoMeta}>NODE GRAPH // INTERACTIVE</span>
              <span className={styles.capDomainPill}>{focusedSkill.domainLabel}</span>
            </div>

            <div className={styles.radarBox}>
              <svg viewBox="0 0 320 320" width="100%" height="100%" aria-label="Interactive skill constellation">
                {/* Orbital rings */}
                <circle cx="160" cy="160" r="120" fill="none" stroke="rgba(148,163,184,0.14)" strokeWidth="1" strokeDasharray="4 6" />
                <circle cx="160" cy="160" r="78" fill="none" stroke="rgba(99,102,241,0.22)" strokeWidth="1" />

                {/* Connection Spokes */}
                {ENRICHED_SKILLS.map((skill, idx) => {
                  const angle = (idx / ENRICHED_SKILLS.length) * Math.PI * 2 - Math.PI / 2;
                  const nx = 160 + Math.cos(angle) * 116;
                  const ny = 160 + Math.sin(angle) * 116;
                  const inDomain = activeDomain === 'all' || skill.domain === activeDomain;
                  const isFocused = skill.id === focusedSkill.id;

                  return (
                    <g key={skill.name}>
                      <line
                        x1="160"
                        y1="160"
                        x2={nx}
                        y2={ny}
                        stroke={
                          isFocused
                            ? '#22d3ee'
                            : inDomain
                              ? 'rgba(99, 102, 241, 0.42)'
                              : 'rgba(148, 163, 184, 0.1)'
                        }
                        strokeWidth={isFocused ? '2' : '1'}
                        strokeDasharray={isFocused ? undefined : '3 4'}
                      />
                      <g
                        style={{ cursor: 'pointer' }}
                        onClick={() => {
                          setActiveDomain('all');
                          setSelectedSkillId(skill.id);
                        }}
                      >
                        <circle
                          cx={nx}
                          cy={ny}
                          r={isFocused ? 18 : 13}
                          fill={isFocused ? 'rgba(34, 211, 238, 0.18)' : '#090e1a'}
                          stroke={
                            isFocused
                              ? '#22d3ee'
                              : inDomain
                                ? 'rgba(99, 102, 241, 0.6)'
                                : 'rgba(148, 163, 184, 0.2)'
                          }
                          strokeWidth={isFocused ? '2' : '1.2'}
                        />
                        <circle
                          cx={nx}
                          cy={ny}
                          r={isFocused ? 4.5 : 3}
                          fill={isFocused ? '#22d3ee' : inDomain ? '#818cf8' : '#475569'}
                        />
                        <text
                          x={nx}
                          y={ny + (ny > 160 ? 27 : -21)}
                          textAnchor="middle"
                          fill={isFocused ? '#ffffff' : inDomain ? '#cbd5e1' : '#64748b'}
                          fontSize="9.5"
                          fontFamily="'Fira Code', monospace"
                        >
                          {skill.shortLabel}
                        </text>
                      </g>
                    </g>
                  );
                })}

                {/* Center Stack Hub */}
                <circle cx="160" cy="160" r="32" fill="#070a14" stroke="#22d3ee" strokeWidth="1.5" strokeOpacity="0.65" />
                <text
                  x="160"
                  y="157"
                  textAnchor="middle"
                  fill="#22d3ee"
                  fontSize="9"
                  fontFamily="'Fira Code', monospace"
                  letterSpacing="1.5"
                >
                  CORE
                </text>
                <text
                  x="160"
                  y="170"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="10.5"
                  fontWeight="700"
                  fontFamily="Inter, sans-serif"
                >
                  STACK
                </text>
              </svg>
            </div>

            <div className={styles.focusReadout} aria-live="polite">
              <AnimatePresence mode="wait">
                <Motion.div
                  key={focusedSkill.name}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                >
                  <span className={styles.monoMeta}>ACTIVE NODE</span>
                  <h3 className={styles.focusTitle} style={{ marginTop: '0.3rem' }}>
                    {focusedSkill.name}
                  </h3>
                  <p className={styles.focusDesc} style={{ marginTop: '0.35rem' }}>
                    {focusedSkill.description}
                  </p>
                </Motion.div>
              </AnimatePresence>
            </div>
          </Motion.div>

          {/* Right: Interactive Capability Cards */}
          <Motion.div
            layout
            className={styles.capabilityGrid}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.08, ease: 'easeOut' }}
          >
            {filteredSkills.map((skill) => {
              const SkillIcon = skill.icon;
              const isSelected = skill.id === focusedSkill.id;
              return (
                <Motion.button
                  layout
                  type="button"
                  key={skill.name}
                  onClick={() => setSelectedSkillId(skill.id)}
                  onMouseEnter={() => setSelectedSkillId(skill.id)}
                  aria-pressed={isSelected}
                  className={`${styles.capabilityCard} ${isSelected ? styles.capabilityCardActive : ''}`}
                >
                  <div className={styles.capTop}>
                    <span className={styles.capIconWrap}>
                      <SkillIcon size={18} />
                    </span>
                    <span className={styles.capDomainPill}>{skill.domainLabel}</span>
                  </div>

                  <h3 className={styles.capName}>{skill.name}</h3>
                  <p className={styles.capDesc}>{skill.description}</p>
                </Motion.button>
              );
            })}
          </Motion.div>
        </div>
      </div>
    </section>
  );
}
