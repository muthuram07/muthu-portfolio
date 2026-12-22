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

export const projectsSection = style({
  position: 'relative',
  padding: 'clamp(4.5rem, 8vh, 7rem) clamp(1.25rem, 5vw, 4.5rem)',
  overflow: 'hidden',
  zIndex: 1,
});

export const projectsContainer = style({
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

export const filterBar = style({
  display: 'inline-flex',
  flexWrap: 'wrap',
  gap: '0.45rem',
  padding: '0.35rem',
  borderRadius: '14px',
  background: 'rgba(10, 15, 28, 0.72)',
  border: '1px solid rgba(148, 163, 184, 0.16)',
});

export const filterTab = style({
  position: 'relative',
  padding: '0.48rem 0.9rem',
  borderRadius: '10px',
  border: 'none',
  background: 'transparent',
  fontFamily: vars.font.code,
  fontSize: '0.75rem',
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

export const filterTabActive = style({
  color: vars.colors.pureWhite,
});

export const filterActiveBg = style({
  position: 'absolute',
  inset: 0,
  borderRadius: '10px',
  background: 'rgba(34, 211, 238, 0.12)',
  border: '1px solid rgba(34, 211, 238, 0.3)',
  zIndex: -1,
});

/* ── Featured Spotlight Stage ── */

export const spotlightStage = style({
  perspective: '1200px',
});

export const spotlightCard = style({
  position: 'relative',
  borderRadius: '26px',
  padding: 'clamp(1.5rem, 3.2vw, 2.5rem)',
  background: 'linear-gradient(155deg, rgba(12, 18, 34, 0.9) 0%, rgba(5, 7, 14, 0.96) 100%)',
  border: '1px solid rgba(148, 163, 184, 0.2)',
  boxShadow: '0 28px 75px rgba(0, 0, 0, 0.56)',
  backdropFilter: 'blur(18px)',
  transformStyle: 'preserve-3d',
  overflow: 'hidden',
});

export const spotlightGlow = style({
  position: 'absolute',
  inset: 0,
  background: 'radial-gradient(circle at 18% 20%, rgba(34, 211, 238, 0.12), rgba(99, 102, 241, 0.08) 45%, transparent 72%)',
  pointerEvents: 'none',
});

export const spotlightGrid = style({
  position: 'relative',
  zIndex: 1,
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 0.9fr) minmax(0, 1.1fr)',
  gap: 'clamp(1.5rem, 3.5vw, 3rem)',
  alignItems: 'center',
  '@media': {
    '(max-width: 900px)': {
      gridTemplateColumns: '1fr',
    },
  },
});

export const blueprintViewport = style({
  position: 'relative',
  aspectRatio: '16 / 10',
  width: '100%',
  borderRadius: '18px',
  background: 'radial-gradient(circle at 50% 45%, rgba(17, 24, 39, 0.9) 0%, rgba(4, 6, 12, 0.98) 100%)',
  border: '1px solid rgba(34, 211, 238, 0.22)',
  overflow: 'hidden',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  transform: 'translateZ(26px)',
});

export const blueprintTag = style({
  position: 'absolute',
  top: '0.85rem',
  left: '0.95rem',
  fontFamily: vars.font.code,
  fontSize: '0.68rem',
  letterSpacing: '0.14em',
  color: vars.colors.cyberTurquoise,
  padding: '0.28rem 0.62rem',
  borderRadius: '6px',
  background: 'rgba(5, 8, 16, 0.8)',
  border: '1px solid rgba(34, 211, 238, 0.22)',
});

export const blueprintStatus = style({
  position: 'absolute',
  bottom: '0.85rem',
  right: '0.95rem',
  fontFamily: vars.font.code,
  fontSize: '0.68rem',
  letterSpacing: '0.08em',
  color: '#cbd5e1',
  padding: '0.28rem 0.62rem',
  borderRadius: '6px',
  background: 'rgba(5, 8, 16, 0.8)',
  border: '1px solid rgba(148, 163, 184, 0.2)',
});

export const spotlightDetails = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: '1rem',
  transform: 'translateZ(30px)',
});

export const spotlightMetaRow = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '0.65rem',
});

export const indexPill = style({
  fontFamily: vars.font.code,
  fontSize: '0.74rem',
  letterSpacing: '0.12em',
  color: vars.colors.cyberTurquoise,
});

export const liveBadge = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.35rem',
  fontFamily: vars.font.code,
  fontSize: '0.7rem',
  color: '#34d399',
  padding: '0.26rem 0.62rem',
  borderRadius: '999px',
  background: 'rgba(16, 185, 129, 0.1)',
  border: '1px solid rgba(52, 211, 153, 0.28)',
});

export const sourceBadge = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.35rem',
  fontFamily: vars.font.code,
  fontSize: '0.7rem',
  color: '#a5b4fc',
  padding: '0.26rem 0.62rem',
  borderRadius: '999px',
  background: 'rgba(99, 102, 241, 0.12)',
  border: '1px solid rgba(99, 102, 241, 0.28)',
});

export const spotlightTitle = style({
  margin: 0,
  fontSize: 'clamp(1.6rem, 2.8vw, 2.25rem)',
  fontWeight: 800,
  letterSpacing: '-0.03em',
  color: vars.colors.pureWhite,
});

export const spotlightDesc = style({
  margin: 0,
  fontSize: 'clamp(0.98rem, 1.45vw, 1.08rem)',
  lineHeight: 1.78,
  color: '#cbd5e1',
  maxWidth: '54ch',
});

export const spotlightActions = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '0.85rem',
  marginTop: '0.35rem',
});

export const primaryAction = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.55rem',
  padding: '0.82rem 1.45rem',
  borderRadius: '11px',
  fontWeight: 700,
  fontSize: '0.9rem',
  color: '#050505',
  background: `linear-gradient(135deg, ${vars.colors.cyberTurquoise} 0%, #818cf8 100%)`,
  textDecoration: 'none',
  boxShadow: '0 10px 28px rgba(34, 211, 238, 0.2)',
  transition: 'transform 0.2s ease, box-shadow 0.2s ease',
  selectors: {
    '&:hover': {
      color: '#050505',
      transform: 'translateY(-2px)',
      boxShadow: '0 14px 36px rgba(34, 211, 238, 0.34)',
    },
    '&:focus-visible': {
      outline: `2px solid ${vars.colors.pureWhite}`,
      outlineOffset: '3px',
    },
  },
});

export const secondaryAction = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.5rem',
  padding: '0.82rem 1.35rem',
  borderRadius: '11px',
  fontWeight: 600,
  fontSize: '0.9rem',
  color: vars.colors.pureWhite,
  background: 'rgba(255, 255, 255, 0.04)',
  border: '1px solid rgba(148, 163, 184, 0.24)',
  textDecoration: 'none',
  transition: 'border-color 0.2s ease, background-color 0.2s ease, transform 0.2s ease',
  selectors: {
    '&:hover': {
      color: vars.colors.cyberTurquoise,
      borderColor: vars.colors.cyberTurquoise,
      backgroundColor: 'rgba(34, 211, 238, 0.08)',
      transform: 'translateY(-2px)',
    },
    '&:focus-visible': {
      outline: `2px solid ${vars.colors.cyberTurquoise}`,
      outlineOffset: '3px',
    },
  },
});

/* ── Project Exhibition Grid ── */

export const deckGrid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))',
  gap: '1.15rem',
});

export const projectCard = style({
  position: 'relative',
  borderRadius: '20px',
  padding: '1.45rem',
  background: 'rgba(8, 12, 22, 0.78)',
  border: '1px solid rgba(148, 163, 184, 0.16)',
  backdropFilter: 'blur(14px)',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  gap: '1rem',
  cursor: 'pointer',
  transition: 'transform 0.25s ease, border-color 0.25s ease, background-color 0.25s ease, box-shadow 0.25s ease',
  selectors: {
    '&:hover': {
      transform: 'translateY(-4px)',
      borderColor: 'rgba(99, 102, 241, 0.45)',
      backgroundColor: 'rgba(12, 18, 34, 0.9)',
      boxShadow: '0 18px 42px rgba(0, 0, 0, 0.42)',
    },
  },
});

export const projectCardSelected = style({
  borderColor: 'rgba(34, 211, 238, 0.5)',
  backgroundColor: 'rgba(12, 19, 36, 0.92)',
  boxShadow: '0 18px 45px rgba(34, 211, 238, 0.12)',
});

export const cardTopRow = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '0.75rem',
});

export const cardNumber = style({
  fontFamily: vars.font.code,
  fontSize: '0.74rem',
  letterSpacing: '0.12em',
  color: vars.colors.cyberTurquoise,
});

export const cardTitle = style({
  margin: '0.35rem 0 0',
  fontSize: '1.15rem',
  fontWeight: 700,
  color: vars.colors.pureWhite,
  letterSpacing: '-0.02em',
});

export const cardDesc = style({
  margin: 0,
  fontSize: '0.92rem',
  lineHeight: 1.68,
  color: vars.colors.slateGray,
});

export const cardFooter = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '0.75rem',
  paddingTop: '0.85rem',
  borderTop: '1px solid rgba(148, 163, 184, 0.12)',
});

export const cardLinks = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '1rem',
});

export const cardTextLink = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.35rem',
  fontFamily: vars.font.code,
  fontSize: '0.76rem',
  fontWeight: 600,
  color: '#cbd5e1',
  textDecoration: 'none',
  selectors: {
    '&:hover': {
      color: vars.colors.cyberTurquoise,
    },
    '&:focus-visible': {
      outline: `2px solid ${vars.colors.cyberTurquoise}`,
      outlineOffset: '3px',
      borderRadius: '4px',
    },
  },
});

export const cardLiveLink = style([
  cardTextLink,
  {
    color: '#34d399',
    selectors: {
      '&:hover': {
        color: '#6ee7b7',
      },
    },
  },
]);

export const inspectBtn = style({
  padding: '0.32rem 0.65rem',
  borderRadius: '7px',
  border: '1px solid rgba(148, 163, 184, 0.2)',
  background: 'rgba(255, 255, 255, 0.03)',
  fontFamily: vars.font.code,
  fontSize: '0.68rem',
  color: vars.colors.slateGray,
  cursor: 'pointer',
  boxShadow: 'none',
  selectors: {
    '&:hover': {
      color: vars.colors.pureWhite,
      borderColor: vars.colors.cyberTurquoise,
      boxShadow: 'none',
    },
    '&:focus-visible': {
      outline: `2px solid ${vars.colors.cyberTurquoise}`,
      outlineOffset: '2px',
    },
  },
});
