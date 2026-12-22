import { style, keyframes } from '@vanilla-extract/css';
import { vars } from '../styles/theme.css';

const beaconPulse = keyframes({
  '0%, 100%': {
    opacity: 1,
    transform: 'scale(1)',
    boxShadow: '0 0 0 0 rgba(34, 211, 238, 0.55)',
  },
  '50%': {
    opacity: 0.72,
    transform: 'scale(1.15)',
    boxShadow: '0 0 0 6px rgba(34, 211, 238, 0)',
  },
});

const spinSlow = keyframes({
  from: { transform: 'rotate(0deg)' },
  to: { transform: 'rotate(360deg)' },
});

export const pageRoot = style({
  position: 'relative',
  minHeight: '100dvh',
  width: '100%',
  background:
    'radial-gradient(circle at 50% 42%, rgba(34, 211, 238, 0.06) 0%, rgba(99, 102, 241, 0.05) 36%, rgba(5, 5, 5, 0.92) 78%)',
  color: vars.colors.pureWhite,
  zIndex: 1,
});

export const tunnelViewport = style({
  position: 'relative',
  width: '100%',
  height: '100dvh',
  overflow: 'hidden',
});

export const galleryCanvasWrap = style({
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
});

/* ── Viewfinder Corner Reticles ── */

export const reticleFrame = style({
  position: 'absolute',
  inset: 'clamp(5.2rem, 11vh, 6.2rem) clamp(1rem, 3.5vw, 2.75rem) clamp(6.2rem, 13vh, 7.2rem)',
  pointerEvents: 'none',
  zIndex: 2,
  '@media': {
    '(max-width: 640px)': {
      inset: '5.2rem 0.75rem 7.5rem',
    },
  },
});

const cornerBase = style({
  position: 'absolute',
  width: '22px',
  height: '22px',
  borderColor: 'rgba(34, 211, 238, 0.28)',
  borderStyle: 'solid',
  borderWidth: 0,
});

export const cornerTL = style([cornerBase, { top: 0, left: 0, borderTopWidth: '1px', borderLeftWidth: '1px' }]);
export const cornerTR = style([cornerBase, { top: 0, right: 0, borderTopWidth: '1px', borderRightWidth: '1px' }]);
export const cornerBL = style([cornerBase, { bottom: 0, left: 0, borderBottomWidth: '1px', borderLeftWidth: '1px' }]);
export const cornerBR = style([cornerBase, { bottom: 0, right: 0, borderBottomWidth: '1px', borderRightWidth: '1px' }]);

/* ── Editorial Header Overlay ── */

export const editorialOverlay = style({
  position: 'absolute',
  top: 'clamp(5.4rem, 10vh, 6.4rem)',
  left: 'clamp(1.25rem, 4.5vw, 3.5rem)',
  right: 'clamp(1.25rem, 4.5vw, 3.5rem)',
  maxWidth: '1260px',
  margin: '0 auto',
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'flex-start',
  justifyContent: 'space-between',
  gap: '1rem',
  pointerEvents: 'none',
  zIndex: 4,
  transition: 'opacity 0.45s ease, transform 0.45s ease',
});

export const editorialDimmed = style({
  opacity: 0.22,
  transform: 'translateY(-4px)',
});

export const editorialHeaderBlock = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: '0.65rem',
  pointerEvents: 'auto',
});

export const eyebrowRow = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '0.75rem',
});

export const coordBadge = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.55rem',
  fontFamily: vars.font.code,
  fontSize: '0.72rem',
  letterSpacing: '0.14em',
  textTransform: 'uppercase',
  color: vars.colors.cyberTurquoise,
  padding: '0.38rem 0.8rem',
  borderRadius: '999px',
  background: 'rgba(7, 10, 19, 0.78)',
  border: '1px solid rgba(34, 211, 238, 0.26)',
  backdropFilter: 'blur(12px)',
});

export const beaconDot = style({
  width: '6px',
  height: '6px',
  borderRadius: '50%',
  backgroundColor: vars.colors.cyberTurquoise,
  animation: `${beaconPulse} 2.6s ease-in-out infinite`,
});

export const tamilCaption = style({
  fontFamily: "'Noto Sans Tamil', sans-serif",
  fontSize: '0.86rem',
  letterSpacing: '0.06em',
  color: 'rgba(148, 163, 184, 0.65)',
  userSelect: 'none',
});

export const pageTitle = style({
  margin: 0,
  fontFamily: vars.font.body,
  fontWeight: 800,
  fontSize: 'clamp(1.75rem, 3.6vw, 2.85rem)',
  lineHeight: 1.02,
  letterSpacing: '-0.04em',
  color: vars.colors.pureWhite,
  textShadow: '0 8px 32px rgba(0, 0, 0, 0.65)',
});

export const titleOutline = style({
  display: 'inline-block',
  color: 'transparent',
  WebkitTextStroke: '1.2px rgba(255, 255, 255, 0.45)',
  backgroundImage: `linear-gradient(100deg, ${vars.colors.pureWhite} 0%, ${vars.colors.cyberTurquoise} 38%, rgba(255, 255, 255, 0) 56%, rgba(255, 255, 255, 0) 100%)`,
  backgroundClip: 'text',
  WebkitBackgroundClip: 'text',
  backgroundSize: '230% 100%',
  backgroundPosition: '100% 0',
  transition: 'background-position 0.6s cubic-bezier(0.16, 1, 0.3, 1), -webkit-text-stroke-color 0.4s ease',
  selectors: {
    [`${editorialHeaderBlock}:hover &`]: {
      backgroundPosition: '0% 0',
      WebkitTextStroke: '1.2px rgba(34, 211, 238, 0.78)',
    },
  },
});

export const topRightBackBtn = style({
  pointerEvents: 'auto',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.45rem',
  padding: '0.48rem 0.9rem',
  borderRadius: '10px',
  fontFamily: vars.font.code,
  fontSize: '0.73rem',
  letterSpacing: '0.06em',
  color: '#cbd5e1',
  background: 'rgba(7, 10, 19, 0.78)',
  border: '1px solid rgba(148, 163, 184, 0.22)',
  backdropFilter: 'blur(12px)',
  cursor: 'pointer',
  boxShadow: 'none',
  transition: 'border-color 0.2s ease, color 0.2s ease, background-color 0.2s ease',
  selectors: {
    '&:hover': {
      color: vars.colors.cyberTurquoise,
      borderColor: 'rgba(34, 211, 238, 0.45)',
      backgroundColor: 'rgba(34, 211, 238, 0.08)',
      boxShadow: 'none',
    },
    '&:focus-visible': {
      outline: `2px solid ${vars.colors.cyberTurquoise}`,
      outlineOffset: '2px',
    },
  },
});

/* ── Bottom Viewfinder Control Dock ── */

export const hudDockWrap = style({
  position: 'fixed',
  bottom: 'clamp(0.85rem, 2.5vh, 1.5rem)',
  left: '50%',
  transform: 'translateX(-50%)',
  width: 'min(94vw, 980px)',
  zIndex: 20,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '0.55rem',
  pointerEvents: 'none',
});

export const hudDock = style({
  width: '100%',
  pointerEvents: 'auto',
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '0.75rem',
  padding: '0.62rem 0.85rem',
  borderRadius: '16px',
  background: 'rgba(7, 10, 19, 0.84)',
  border: '1px solid rgba(34, 211, 238, 0.2)',
  boxShadow: '0 20px 50px rgba(0, 0, 0, 0.65)',
  backdropFilter: 'blur(18px)',
});

export const focalButton = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.65rem',
  padding: '0.35rem 0.65rem',
  borderRadius: '10px',
  background: 'rgba(255, 255, 255, 0.03)',
  border: '1px solid rgba(148, 163, 184, 0.16)',
  color: vars.colors.pureWhite,
  cursor: 'pointer',
  boxShadow: 'none',
  minWidth: 0,
  maxWidth: '280px',
  transition: 'border-color 0.2s ease, background-color 0.2s ease',
  selectors: {
    '&:hover': {
      borderColor: 'rgba(34, 211, 238, 0.45)',
      backgroundColor: 'rgba(34, 211, 238, 0.07)',
      boxShadow: 'none',
    },
    '&:focus-visible': {
      outline: `2px solid ${vars.colors.cyberTurquoise}`,
      outlineOffset: '2px',
    },
  },
  '@media': {
    '(max-width: 640px)': {
      maxWidth: '100%',
      flex: '1 1 100%',
      justifyContent: 'space-between',
    },
  },
});

export const focalCode = style({
  fontFamily: vars.font.code,
  fontSize: '0.72rem',
  letterSpacing: '0.1em',
  color: vars.colors.cyberTurquoise,
  flexShrink: 0,
});

export const focalTitle = style({
  fontSize: '0.84rem',
  fontWeight: 600,
  color: '#e2e8f0',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
});

export const transportGroup = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.35rem',
});

export const iconBtn = style({
  width: '34px',
  height: '34px',
  padding: 0,
  borderRadius: '9px',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'rgba(255, 255, 255, 0.04)',
  border: '1px solid rgba(148, 163, 184, 0.2)',
  color: '#cbd5e1',
  cursor: 'pointer',
  boxShadow: 'none',
  transition: 'border-color 0.2s ease, color 0.2s ease, background-color 0.2s ease',
  selectors: {
    '&:hover': {
      borderColor: vars.colors.cyberTurquoise,
      color: vars.colors.cyberTurquoise,
      backgroundColor: 'rgba(34, 211, 238, 0.08)',
      boxShadow: 'none',
    },
    '&:focus-visible': {
      outline: `2px solid ${vars.colors.cyberTurquoise}`,
      outlineOffset: '2px',
    },
  },
});

export const viewSwitchTrack = style({
  position: 'relative',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.25rem',
  padding: '0.24rem',
  borderRadius: '11px',
  background: 'rgba(5, 7, 14, 0.8)',
  border: '1px solid rgba(148, 163, 184, 0.16)',
});

export const viewSwitchBtn = style({
  position: 'relative',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.38rem',
  padding: '0.36rem 0.72rem',
  borderRadius: '8px',
  border: 'none',
  background: 'transparent',
  fontFamily: vars.font.code,
  fontSize: '0.71rem',
  letterSpacing: '0.04em',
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

export const viewSwitchBtnActive = style({
  color: vars.colors.pureWhite,
});

export const viewSwitchPill = style({
  position: 'absolute',
  inset: 0,
  borderRadius: '8px',
  background: 'rgba(34, 211, 238, 0.13)',
  border: '1px solid rgba(34, 211, 238, 0.34)',
  zIndex: -1,
});

export const hintCaption = style({
  margin: 0,
  fontFamily: vars.font.code,
  fontSize: '0.67rem',
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  color: 'rgba(148, 163, 184, 0.78)',
  textAlign: 'center',
  textShadow: '0 2px 12px rgba(0, 0, 0, 0.8)',
  '@media': {
    '(max-width: 640px)': {
      fontSize: '0.6rem',
      letterSpacing: '0.08em',
    },
  },
});

/* ── Contact Sheet View ── */

export const sheetSection = style({
  position: 'relative',
  maxWidth: '1260px',
  margin: '0 auto',
  padding: 'calc(80px + clamp(1.5rem, 4vh, 2.75rem)) clamp(1.25rem, 4.5vw, 3rem) 7.5rem',
  display: 'flex',
  flexDirection: 'column',
  gap: '2rem',
});

export const sheetHeader = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'flex-end',
  justifyContent: 'space-between',
  gap: '1.25rem',
});

export const filterBar = style({
  display: 'inline-flex',
  flexWrap: 'wrap',
  gap: '0.4rem',
  padding: '0.32rem',
  borderRadius: '13px',
  background: 'rgba(10, 15, 28, 0.76)',
  border: '1px solid rgba(148, 163, 184, 0.18)',
});

export const filterTab = style({
  position: 'relative',
  padding: '0.42rem 0.82rem',
  borderRadius: '9px',
  border: 'none',
  background: 'transparent',
  fontFamily: vars.font.code,
  fontSize: '0.73rem',
  letterSpacing: '0.04em',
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
  },
});

export const filterTabActive = style({
  color: vars.colors.pureWhite,
});

export const filterActiveBg = style({
  position: 'absolute',
  inset: 0,
  borderRadius: '9px',
  background: 'rgba(34, 211, 238, 0.13)',
  border: '1px solid rgba(34, 211, 238, 0.32)',
  zIndex: -1,
});

export const contactGrid = style({
  columns: '3 310px',
  columnGap: '1.15rem',
  '@media': {
    '(max-width: 680px)': {
      columns: '1',
    },
  },
});

export const sheetCard = style({
  position: 'relative',
  breakInside: 'avoid',
  marginBottom: '1.15rem',
  borderRadius: '16px',
  overflow: 'hidden',
  background: 'rgba(8, 12, 22, 0.84)',
  border: '1px solid rgba(148, 163, 184, 0.16)',
  cursor: 'pointer',
  padding: 0,
  display: 'block',
  width: '100%',
  textAlign: 'left',
  boxShadow: '0 16px 40px rgba(0, 0, 0, 0.42)',
  transition: 'transform 0.28s ease, border-color 0.28s ease, box-shadow 0.28s ease',
  selectors: {
    '&:hover': {
      transform: 'translateY(-4px)',
      borderColor: 'rgba(34, 211, 238, 0.45)',
      boxShadow: '0 24px 55px rgba(34, 211, 238, 0.12)',
    },
    '&:focus-visible': {
      outline: `2px solid ${vars.colors.cyberTurquoise}`,
      outlineOffset: '3px',
    },
  },
});

export const sheetImg = style({
  display: 'block',
  width: '100%',
  height: 'auto',
  objectFit: 'cover',
  transition: 'transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)',
  selectors: {
    [`${sheetCard}:hover &`]: {
      transform: 'scale(1.03)',
    },
  },
});

export const sheetCardOverlay = style({
  position: 'absolute',
  inset: 0,
  background: 'linear-gradient(to top, rgba(3, 4, 8, 0.88) 0%, rgba(3, 4, 8, 0.15) 45%, transparent 100%)',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'flex-end',
  padding: '1rem',
  opacity: 0.88,
  transition: 'opacity 0.25s ease',
  selectors: {
    [`${sheetCard}:hover &`]: {
      opacity: 1,
    },
  },
});

export const sheetCardMeta = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '0.5rem',
});

export const sheetCardIndex = style({
  fontFamily: vars.font.code,
  fontSize: '0.7rem',
  letterSpacing: '0.12em',
  color: vars.colors.cyberTurquoise,
});

export const sheetCardTitle = style({
  margin: '0.2rem 0 0',
  fontSize: '0.96rem',
  fontWeight: 700,
  color: vars.colors.pureWhite,
  letterSpacing: '-0.015em',
});

/* ── Loading & Error States ── */

export const stateCenter = style({
  position: 'absolute',
  inset: 0,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '1.25rem',
  padding: '1.5rem',
  textAlign: 'center',
  zIndex: 5,
});

export const apertureSpinner = style({
  width: '54px',
  height: '54px',
  borderRadius: '50%',
  border: '1.5px solid rgba(34, 211, 238, 0.2)',
  borderTopColor: vars.colors.cyberTurquoise,
  borderRightColor: vars.colors.electricIndigo,
  animation: `${spinSlow} 1.1s linear infinite`,
});

export const stateCard = style({
  maxWidth: '460px',
  padding: '1.75rem',
  borderRadius: '20px',
  background: 'rgba(8, 12, 22, 0.88)',
  border: '1px solid rgba(148, 163, 184, 0.2)',
  backdropFilter: 'blur(18px)',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '1rem',
});

export const stateActions = style({
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'center',
  gap: '0.75rem',
});

export const primaryActionBtn = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.45rem',
  padding: '0.7rem 1.2rem',
  borderRadius: '10px',
  border: 'none',
  fontWeight: 700,
  fontSize: '0.86rem',
  color: '#050505',
  background: `linear-gradient(135deg, ${vars.colors.cyberTurquoise} 0%, #818cf8 100%)`,
  cursor: 'pointer',
  boxShadow: '0 8px 24px rgba(34, 211, 238, 0.22)',
});

export const secondaryActionBtn = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.45rem',
  padding: '0.7rem 1.15rem',
  borderRadius: '10px',
  fontWeight: 600,
  fontSize: '0.86rem',
  color: vars.colors.pureWhite,
  background: 'rgba(255, 255, 255, 0.04)',
  border: '1px solid rgba(148, 163, 184, 0.24)',
  cursor: 'pointer',
  boxShadow: 'none',
});
