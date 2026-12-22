import { style, keyframes } from '@vanilla-extract/css';
import { vars } from '../styles/theme.css';

const slowSpin = keyframes({
  from: { transform: 'rotate(0deg)' },
  to: { transform: 'rotate(360deg)' },
});

const pulseBeacon = keyframes({
  '0%, 100%': {
    opacity: 1,
    boxShadow: '0 0 0 0 rgba(34, 211, 238, 0.5)',
  },
  '50%': {
    opacity: 0.75,
    boxShadow: '0 0 0 6px rgba(34, 211, 238, 0)',
  },
});

export const aboutSection = style({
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

export const aboutContainer = style({
  position: 'relative',
  maxWidth: '1260px',
  margin: '0 auto',
  display: 'flex',
  flexDirection: 'column',
  gap: 'clamp(2.25rem, 4vw, 3.5rem)',
});

export const headerBlock = style({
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
  animation: `${pulseBeacon} 2.6s ease-in-out infinite`,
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

export const titleAccentStroke = style({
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
      WebkitTextStroke: '1.25px rgba(34, 211, 238, 0.7)',
    },
  },
});

export const headerMeta = style({
  display: 'flex',
  alignItems: 'center',
  gap: '1rem',
  fontFamily: vars.font.code,
  fontSize: '0.78rem',
  color: vars.colors.slateGray,
  letterSpacing: '0.06em',
});

export const tamilAccent = style({
  fontFamily: "'Noto Sans Tamil', sans-serif",
  fontSize: '0.92rem',
  color: 'rgba(148, 163, 184, 0.55)',
  userSelect: 'none',
});

/* ── Main Asymmetric Stage ── */

export const storyGrid = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 0.92fr) minmax(0, 1.08fr)',
  gap: 'clamp(1.75rem, 4vw, 3.5rem)',
  alignItems: 'start',
  '@media': {
    '(max-width: 960px)': {
      gridTemplateColumns: '1fr',
      gap: '2rem',
    },
  },
});

/* ── Left: Interactive 3D Story Prism ── */

export const prismStage = style({
  position: 'sticky',
  top: '108px',
  perspective: '1100px',
  width: '100%',
  '@media': {
    '(max-width: 960px)': {
      position: 'relative',
      top: 'auto',
    },
  },
});

export const prismCard = style({
  position: 'relative',
  borderRadius: '24px',
  padding: 'clamp(1.5rem, 3vw, 2.25rem)',
  background: 'linear-gradient(155deg, rgba(12, 18, 34, 0.88) 0%, rgba(5, 7, 14, 0.94) 100%)',
  border: '1px solid rgba(148, 163, 184, 0.18)',
  boxShadow: '0 28px 70px rgba(0, 0, 0, 0.55)',
  backdropFilter: 'blur(18px)',
  transformStyle: 'preserve-3d',
  overflow: 'hidden',
  display: 'flex',
  flexDirection: 'column',
  gap: '1.35rem',
  minHeight: '390px',
  justifyContent: 'space-between',
  '@media': {
    '(max-width: 640px)': {
      minHeight: '330px',
    },
  },
});

export const prismGlow = style({
  position: 'absolute',
  inset: '-25%',
  pointerEvents: 'none',
  transition: 'background 0.5s ease',
  zIndex: 0,
});

export const prismReticleWrap = style({
  position: 'absolute',
  top: '-48px',
  right: '-48px',
  width: '210px',
  height: '210px',
  pointerEvents: 'none',
  opacity: 0.45,
  animation: `${slowSpin} 52s linear infinite`,
  zIndex: 0,
});

export const prismTopRow = style({
  position: 'relative',
  zIndex: 1,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '1rem',
  transform: 'translateZ(26px)',
});

export const prismIconShell = style({
  width: '54px',
  height: '54px',
  borderRadius: '14px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'rgba(255, 255, 255, 0.04)',
  border: '1px solid rgba(34, 211, 238, 0.28)',
  color: vars.colors.cyberTurquoise,
  boxShadow: '0 10px 24px rgba(0, 0, 0, 0.3)',
});

export const prismIndexBadge = style({
  fontFamily: vars.font.code,
  fontSize: '0.74rem',
  letterSpacing: '0.16em',
  textTransform: 'uppercase',
  color: vars.colors.slateGray,
  padding: '0.35rem 0.72rem',
  borderRadius: '999px',
  border: '1px solid rgba(148, 163, 184, 0.18)',
  background: 'rgba(5, 5, 5, 0.5)',
});

export const prismBody = style({
  position: 'relative',
  zIndex: 1,
  display: 'flex',
  flexDirection: 'column',
  gap: '0.85rem',
  transform: 'translateZ(34px)',
});

export const prismCategory = style({
  fontFamily: vars.font.code,
  fontSize: '0.74rem',
  letterSpacing: '0.14em',
  textTransform: 'uppercase',
  color: vars.colors.cyberTurquoise,
});

export const prismHeading = style({
  margin: 0,
  fontSize: 'clamp(1.45rem, 2.5vw, 1.9rem)',
  fontWeight: 700,
  letterSpacing: '-0.025em',
  color: vars.colors.pureWhite,
});

export const prismText = style({
  margin: 0,
  fontSize: 'clamp(0.98rem, 1.4vw, 1.08rem)',
  lineHeight: 1.78,
  color: '#cbd5e1',
});

export const prismFooter = style({
  position: 'relative',
  zIndex: 1,
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '0.85rem',
  paddingTop: '1rem',
  borderTop: '1px solid rgba(148, 163, 184, 0.14)',
  transform: 'translateZ(22px)',
});

export const prismTags = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '0.45rem',
});

export const prismTag = style({
  fontFamily: vars.font.code,
  fontSize: '0.7rem',
  color: '#cbd5e1',
  padding: '0.28rem 0.62rem',
  borderRadius: '6px',
  background: 'rgba(99, 102, 241, 0.1)',
  border: '1px solid rgba(99, 102, 241, 0.24)',
});

export const prismControls = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.45rem',
});

export const navStepButton = style({
  width: '36px',
  height: '36px',
  padding: 0,
  borderRadius: '10px',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'rgba(255, 255, 255, 0.04)',
  border: '1px solid rgba(148, 163, 184, 0.22)',
  color: vars.colors.pureWhite,
  cursor: 'pointer',
  boxShadow: 'none',
  transition: 'border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease',
  selectors: {
    '&:hover': {
      borderColor: vars.colors.cyberTurquoise,
      backgroundColor: 'rgba(34, 211, 238, 0.1)',
      color: vars.colors.cyberTurquoise,
      boxShadow: 'none',
    },
    '&:focus-visible': {
      outline: `2px solid ${vars.colors.cyberTurquoise}`,
      outlineOffset: '2px',
    },
  },
});

/* ── Right: Architectural Story Tracks ── */

export const trackList = style({
  display: 'flex',
  flexDirection: 'column',
  borderTop: '1px solid rgba(148, 163, 184, 0.14)',
});

export const trackButton = style({
  position: 'relative',
  width: '100%',
  textAlign: 'left',
  background: 'transparent',
  border: 'none',
  borderBottom: '1px solid rgba(148, 163, 184, 0.14)',
  borderRadius: 0,
  padding: '1.2rem 1rem 1.2rem 1.25rem',
  cursor: 'pointer',
  boxShadow: 'none',
  display: 'grid',
  gridTemplateColumns: 'auto minmax(0, 1fr) auto',
  alignItems: 'start',
  gap: '1rem',
  transition: 'background-color 0.25s ease',
  selectors: {
    '&:hover': {
      backgroundColor: 'rgba(99, 102, 241, 0.05)',
      boxShadow: 'none',
    },
    '&:focus-visible': {
      outline: `2px solid ${vars.colors.cyberTurquoise}`,
      outlineOffset: '-2px',
    },
  },
  '@media': {
    '(max-width: 540px)': {
      padding: '1rem 0.65rem 1rem 0.9rem',
      gap: '0.75rem',
    },
  },
});

export const trackButtonActive = style({
  backgroundColor: 'rgba(34, 211, 238, 0.045)',
});

export const trackActiveBar = style({
  position: 'absolute',
  left: 0,
  top: '12%',
  bottom: '12%',
  width: '3px',
  borderRadius: '999px',
  background: `linear-gradient(180deg, ${vars.colors.cyberTurquoise}, ${vars.colors.electricIndigo})`,
  boxShadow: '0 0 12px rgba(34, 211, 238, 0.45)',
});

export const trackNumber = style({
  fontFamily: vars.font.code,
  fontSize: '0.78rem',
  fontWeight: 600,
  letterSpacing: '0.08em',
  color: vars.colors.slateGray,
  paddingTop: '0.2rem',
  transition: 'color 0.25s ease',
});

export const trackNumberActive = style({
  color: vars.colors.cyberTurquoise,
});

export const trackContent = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.35rem',
  minWidth: 0,
});

export const trackTitle = style({
  fontSize: '1.05rem',
  fontWeight: 700,
  color: vars.colors.pureWhite,
  letterSpacing: '-0.01em',
});

export const trackText = style({
  margin: 0,
  fontSize: '0.94rem',
  lineHeight: 1.65,
  color: vars.colors.slateGray,
});

export const trackChevron = style({
  color: 'rgba(148, 163, 184, 0.45)',
  paddingTop: '0.2rem',
  transition: 'transform 0.25s ease, color 0.25s ease',
});

export const trackChevronActive = style({
  color: vars.colors.cyberTurquoise,
  transform: 'translateX(3px)',
});
