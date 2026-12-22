import { style, keyframes } from '@vanilla-extract/css';
import { vars } from '../styles/theme.css';

const beaconPulse = keyframes({
  '0%, 100%': {
    opacity: 1,
    boxShadow: '0 0 0 0 rgba(34, 211, 238, 0.5)',
  },
  '50%': {
    opacity: 0.72,
    boxShadow: '0 0 0 6px rgba(34, 211, 238, 0)',
  },
});

export const skillsSection = style({
  position: 'relative',
  padding: 'clamp(4.5rem, 8vh, 7rem) clamp(1.25rem, 5vw, 4.5rem)',
  overflow: 'hidden',
  zIndex: 1,
});

export const topDividerGlow = style({
  position: 'absolute',
  top: 0,
  left: '50%',
  transform: 'translateX(-50%)',
  width: 'min(920px, 88vw)',
  height: '1px',
  background: `linear-gradient(90deg, transparent 0%, rgba(99, 102, 241, 0.38) 32%, rgba(34, 211, 238, 0.5) 50%, rgba(99, 102, 241, 0.38) 68%, transparent 100%)`,
  pointerEvents: 'none',
});

export const skillsContainer = style({
  position: 'relative',
  maxWidth: '1260px',
  margin: '0 auto',
  display: 'flex',
  flexDirection: 'column',
  gap: 'clamp(2rem, 4vw, 3rem)',
});

export const headerRow = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'flex-end',
  justifyContent: 'space-between',
  gap: '1.5rem',
});

export const headerLeft = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: '0.9rem',
});

export const eyebrowBadge = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.6rem',
  fontFamily: vars.font.code,
  fontSize: '0.75rem',
  letterSpacing: '0.14em',
  textTransform: 'uppercase',
  color: vars.colors.cyberTurquoise,
  padding: '0.4rem 0.85rem',
  borderRadius: '999px',
  background: 'rgba(10, 15, 28, 0.72)',
  border: '1px solid rgba(34, 211, 238, 0.24)',
});

export const eyebrowDot = style({
  width: '6px',
  height: '6px',
  borderRadius: '50%',
  backgroundColor: vars.colors.cyberTurquoise,
  animation: `${beaconPulse} 2.6s ease-in-out infinite`,
});

export const sectionTitle = style({
  margin: 0,
  fontFamily: vars.font.body,
  fontWeight: 800,
  fontSize: 'clamp(2.15rem, 4.6vw, 3.6rem)',
  lineHeight: 1.02,
  letterSpacing: '-0.04em',
  color: vars.colors.pureWhite,
});

export const titleOutline = style({
  display: 'inline-block',
  color: 'transparent',
  WebkitTextStroke: '1.25px rgba(255, 255, 255, 0.42)',
  backgroundImage: `linear-gradient(100deg, ${vars.colors.pureWhite} 0%, ${vars.colors.cyberTurquoise} 38%, rgba(255, 255, 255, 0) 56%, rgba(255, 255, 255, 0) 100%)`,
  backgroundClip: 'text',
  WebkitBackgroundClip: 'text',
  backgroundSize: '230% 100%',
  backgroundPosition: '100% 0',
  transition: 'background-position 0.6s cubic-bezier(0.16, 1, 0.3, 1), -webkit-text-stroke-color 0.4s ease',
  selectors: {
    [`${headerLeft}:hover &`]: {
      backgroundPosition: '0% 0',
      WebkitTextStroke: '1.25px rgba(34, 211, 238, 0.72)',
    },
  },
});

export const domainTabs = style({
  display: 'inline-flex',
  flexWrap: 'wrap',
  gap: '0.45rem',
  padding: '0.35rem',
  borderRadius: '14px',
  background: 'rgba(10, 15, 28, 0.72)',
  border: '1px solid rgba(148, 163, 184, 0.16)',
});

export const domainTab = style({
  position: 'relative',
  padding: '0.48rem 0.88rem',
  borderRadius: '10px',
  border: 'none',
  background: 'transparent',
  fontFamily: vars.font.code,
  fontSize: '0.74rem',
  color: vars.colors.slateGray,
  cursor: 'pointer',
  boxShadow: 'none',
  zIndex: 1,
  transition: 'color 0.2s ease',
  selectors: {
    '&:hover': {
      color: vars.colors.pureWhite,
      boxShadow: 'none',
    },
    '&:focus-visible': {
      outline: `2px solid ${vars.colors.cyberTurquoise}`,
      outlineOffset: '2px',
    },
  },
});

export const domainTabActive = style({
  color: vars.colors.pureWhite,
});

export const domainTabBg = style({
  position: 'absolute',
  inset: 0,
  borderRadius: '10px',
  background: 'rgba(99, 102, 241, 0.16)',
  border: '1px solid rgba(99, 102, 241, 0.38)',
  zIndex: -1,
});

/* ── Split Stage: Constellation + Capability Matrix ── */

export const skillsGrid = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 0.88fr) minmax(0, 1.12fr)',
  gap: 'clamp(1.75rem, 4vw, 3.25rem)',
  alignItems: 'start',
  '@media': {
    '(max-width: 960px)': {
      gridTemplateColumns: '1fr',
    },
  },
});

export const constellationPanel = style({
  position: 'sticky',
  top: '108px',
  borderRadius: '24px',
  padding: '1.65rem',
  background: 'linear-gradient(160deg, rgba(12, 18, 34, 0.88) 0%, rgba(5, 7, 14, 0.95) 100%)',
  border: '1px solid rgba(148, 163, 184, 0.18)',
  boxShadow: '0 24px 65px rgba(0, 0, 0, 0.5)',
  backdropFilter: 'blur(18px)',
  display: 'flex',
  flexDirection: 'column',
  gap: '1.25rem',
  '@media': {
    '(max-width: 960px)': {
      position: 'relative',
      top: 'auto',
    },
  },
});

export const constellationHeader = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '0.75rem',
});

export const monoMeta = style({
  fontFamily: vars.font.code,
  fontSize: '0.72rem',
  letterSpacing: '0.14em',
  textTransform: 'uppercase',
  color: vars.colors.cyberTurquoise,
});

export const radarBox = style({
  width: '100%',
  maxWidth: '340px',
  margin: '0 auto',
});

export const focusReadout = style({
  paddingTop: '1rem',
  borderTop: '1px solid rgba(148, 163, 184, 0.14)',
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
  minHeight: '115px',
});

export const focusTitle = style({
  margin: 0,
  fontSize: '1.22rem',
  fontWeight: 700,
  color: vars.colors.pureWhite,
});

export const focusDesc = style({
  margin: 0,
  fontSize: '0.94rem',
  lineHeight: 1.7,
  color: '#cbd5e1',
});

/* ── Capability Nodes Matrix ── */

export const capabilityGrid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: '1rem',
  '@media': {
    '(max-width: 640px)': {
      gridTemplateColumns: '1fr',
    },
  },
});

export const capabilityCard = style({
  position: 'relative',
  textAlign: 'left',
  borderRadius: '18px',
  padding: '1.35rem',
  background: 'rgba(8, 12, 22, 0.78)',
  border: '1px solid rgba(148, 163, 184, 0.16)',
  backdropFilter: 'blur(12px)',
  cursor: 'pointer',
  boxShadow: 'none',
  display: 'flex',
  flexDirection: 'column',
  gap: '0.75rem',
  transition: 'transform 0.22s ease, border-color 0.22s ease, background-color 0.22s ease, box-shadow 0.22s ease',
  selectors: {
    '&:hover': {
      transform: 'translateY(-3px)',
      borderColor: 'rgba(34, 211, 238, 0.4)',
      backgroundColor: 'rgba(13, 20, 38, 0.88)',
      boxShadow: '0 14px 36px rgba(0, 0, 0, 0.4)',
    },
    '&:focus-visible': {
      outline: `2px solid ${vars.colors.cyberTurquoise}`,
      outlineOffset: '2px',
    },
  },
});

export const capabilityCardActive = style({
  borderColor: 'rgba(34, 211, 238, 0.58)',
  backgroundColor: 'rgba(13, 21, 40, 0.94)',
  boxShadow: '0 16px 40px rgba(34, 211, 238, 0.12)',
});

export const capTop = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '0.75rem',
});

export const capIconWrap = style({
  width: '38px',
  height: '38px',
  borderRadius: '10px',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'rgba(99, 102, 241, 0.12)',
  border: '1px solid rgba(99, 102, 241, 0.28)',
  color: vars.colors.cyberTurquoise,
});

export const capDomainPill = style({
  fontFamily: vars.font.code,
  fontSize: '0.68rem',
  letterSpacing: '0.06em',
  color: vars.colors.slateGray,
  padding: '0.24rem 0.55rem',
  borderRadius: '999px',
  background: 'rgba(255, 255, 255, 0.04)',
  border: '1px solid rgba(148, 163, 184, 0.14)',
});

export const capName = style({
  margin: 0,
  fontSize: '1.05rem',
  fontWeight: 700,
  color: vars.colors.pureWhite,
});

export const capDesc = style({
  margin: 0,
  fontSize: '0.9rem',
  lineHeight: 1.65,
  color: vars.colors.slateGray,
});
