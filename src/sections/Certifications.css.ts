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

export const certsSection = style({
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
  background: `linear-gradient(90deg, transparent 0%, rgba(34, 211, 238, 0.45) 35%, rgba(99, 102, 241, 0.55) 50%, rgba(34, 211, 238, 0.45) 65%, transparent 100%)`,
  pointerEvents: 'none',
});

export const certsContainer = style({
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

export const providerFilterBar = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '0.45rem',
});

export const providerChip = style({
  position: 'relative',
  padding: '0.42rem 0.82rem',
  borderRadius: '999px',
  border: '1px solid rgba(148, 163, 184, 0.18)',
  background: 'rgba(10, 15, 28, 0.65)',
  fontFamily: vars.font.code,
  fontSize: '0.72rem',
  color: vars.colors.slateGray,
  cursor: 'pointer',
  boxShadow: 'none',
  transition: 'color 0.2s ease, border-color 0.2s ease, background-color 0.2s ease',
  selectors: {
    '&:hover': {
      color: vars.colors.pureWhite,
      borderColor: 'rgba(34, 211, 238, 0.45)',
      boxShadow: 'none',
    },
    '&:focus-visible': {
      outline: `2px solid ${vars.colors.cyberTurquoise}`,
      outlineOffset: '2px',
    },
  },
});

export const providerChipActive = style({
  color: '#050505',
  fontWeight: 600,
  background: `linear-gradient(135deg, ${vars.colors.cyberTurquoise}, #818cf8)`,
  borderColor: 'transparent',
  selectors: {
    '&:hover': {
      color: '#050505',
    },
  },
});

/* ── Credential Ledger Timeline ── */

export const ledgerWrap = style({
  position: 'relative',
  paddingLeft: '2.25rem',
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
  '@media': {
    '(max-width: 640px)': {
      paddingLeft: '1.5rem',
    },
  },
});

export const ledgerSpine = style({
  position: 'absolute',
  left: '7px',
  top: '0.75rem',
  bottom: '0.75rem',
  width: '2px',
  background: `linear-gradient(to bottom, ${vars.colors.cyberTurquoise}, ${vars.colors.electricIndigo} 65%, rgba(99, 102, 241, 0.1))`,
  borderRadius: '999px',
});

export const credentialRow = style({
  position: 'relative',
  borderRadius: '20px',
  padding: '1.4rem 1.55rem',
  background: 'linear-gradient(155deg, rgba(11, 16, 30, 0.86) 0%, rgba(6, 9, 18, 0.94) 100%)',
  border: '1px solid rgba(148, 163, 184, 0.16)',
  backdropFilter: 'blur(14px)',
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) auto',
  alignItems: 'center',
  gap: '1rem 1.75rem',
  transition: 'transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease',
  selectors: {
    '&:hover': {
      transform: 'translateX(4px)',
      borderColor: 'rgba(34, 211, 238, 0.42)',
      boxShadow: '0 18px 44px rgba(0, 0, 0, 0.45)',
    },
  },
  '@media': {
    '(max-width: 768px)': {
      gridTemplateColumns: '1fr',
      padding: '1.25rem',
    },
  },
});

export const spineNode = style({
  position: 'absolute',
  left: '-2.25rem',
  top: '1.75rem',
  width: '16px',
  height: '16px',
  borderRadius: '50%',
  background: '#050505',
  border: `2px solid ${vars.colors.cyberTurquoise}`,
  boxShadow: '0 0 12px rgba(34, 211, 238, 0.45)',
  transform: 'translateX(0px)',
  '@media': {
    '(max-width: 640px)': {
      left: '-1.5rem',
      width: '14px',
      height: '14px',
    },
  },
});

export const credBody = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.55rem',
  minWidth: 0,
});

export const credMetaRow = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '0.65rem',
});

export const credSerial = style({
  fontFamily: vars.font.code,
  fontSize: '0.72rem',
  letterSpacing: '0.12em',
  color: vars.colors.cyberTurquoise,
});

export const providerPill = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.35rem',
  fontFamily: vars.font.code,
  fontSize: '0.7rem',
  color: '#e2e8f0',
  padding: '0.24rem 0.65rem',
  borderRadius: '999px',
  background: 'rgba(99, 102, 241, 0.14)',
  border: '1px solid rgba(99, 102, 241, 0.32)',
});

export const credTitle = style({
  margin: 0,
  fontSize: 'clamp(1.06rem, 1.8vw, 1.22rem)',
  fontWeight: 700,
  color: vars.colors.pureWhite,
  letterSpacing: '-0.02em',
});

export const credDesc = style({
  margin: 0,
  fontSize: '0.94rem',
  lineHeight: 1.7,
  color: vars.colors.slateGray,
  maxWidth: '72ch',
});

export const verifyLink = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.5rem',
  padding: '0.72rem 1.2rem',
  borderRadius: '11px',
  fontFamily: vars.font.code,
  fontSize: '0.76rem',
  fontWeight: 600,
  letterSpacing: '0.04em',
  color: vars.colors.pureWhite,
  background: 'rgba(255, 255, 255, 0.04)',
  border: '1px solid rgba(148, 163, 184, 0.24)',
  textDecoration: 'none',
  whiteSpace: 'nowrap',
  justifySelf: 'end',
  transition: 'border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease',
  selectors: {
    '&:hover': {
      color: vars.colors.cyberTurquoise,
      borderColor: vars.colors.cyberTurquoise,
      backgroundColor: 'rgba(34, 211, 238, 0.08)',
    },
    '&:focus-visible': {
      outline: `2px solid ${vars.colors.cyberTurquoise}`,
      outlineOffset: '2px',
    },
  },
  '@media': {
    '(max-width: 768px)': {
      justifySelf: 'start',
    },
  },
});
