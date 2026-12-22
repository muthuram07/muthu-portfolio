import { style, keyframes } from '@vanilla-extract/css';
import { vars } from '../styles/theme.css';

const signalPulse = keyframes({
  '0%, 100%': {
    opacity: 1,
    boxShadow: '0 0 0 0 rgba(34, 211, 238, 0.55)',
  },
  '50%': {
    opacity: 0.72,
    boxShadow: '0 0 0 6px rgba(34, 211, 238, 0)',
  },
});

const waveDrift = keyframes({
  '0%, 100%': { transform: 'scale(1)', opacity: 0.32 },
  '50%': { transform: 'scale(1.04)', opacity: 0.52 },
});

export const contactSection = style({
  position: 'relative',
  padding: 'clamp(4.5rem, 8vh, 7rem) clamp(1.25rem, 5vw, 4.5rem) clamp(3rem, 6vh, 5rem)',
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

export const signalBackdrop = style({
  position: 'absolute',
  top: '-120px',
  left: '50%',
  transform: 'translateX(-50%)',
  width: 'min(1100px, 120vw)',
  height: '520px',
  pointerEvents: 'none',
  zIndex: 0,
});

export const signalArcs = style({
  width: '100%',
  height: '100%',
  animation: `${waveDrift} 9s ease-in-out infinite`,
});

export const contactContainer = style({
  position: 'relative',
  zIndex: 1,
  maxWidth: '1260px',
  margin: '0 auto',
  display: 'flex',
  flexDirection: 'column',
  gap: 'clamp(2.25rem, 4vw, 3.25rem)',
});

export const headerArea = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: '0.95rem',
  maxWidth: '680px',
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
  animation: `${signalPulse} 2.6s ease-in-out infinite`,
});

export const sectionTitle = style({
  margin: 0,
  fontFamily: vars.font.body,
  fontWeight: 800,
  fontSize: 'clamp(2.2rem, 4.8vw, 3.75rem)',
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
    [`${headerArea}:hover &`]: {
      backgroundPosition: '0% 0',
      WebkitTextStroke: '1.25px rgba(34, 211, 238, 0.72)',
    },
  },
});

export const sectionLead = style({
  margin: 0,
  fontSize: 'clamp(0.98rem, 1.45vw, 1.1rem)',
  lineHeight: 1.75,
  color: '#cbd5e1',
  maxWidth: '52ch',
});

/* ── Main Asymmetric Split Grid ── */

export const splitGrid = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 0.95fr) minmax(0, 1.05fr)',
  gap: 'clamp(1.75rem, 4vw, 3.25rem)',
  alignItems: 'stretch',
  '@media': {
    '(max-width: 960px)': {
      gridTemplateColumns: '1fr',
      gap: '2rem',
    },
  },
});

export const channelsColumn = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '1.15rem',
  minWidth: 0,
});

/* ── Primary Email Beacon Card ── */

export const emailBeaconCard = style({
  position: 'relative',
  borderRadius: '22px',
  padding: '1.55rem',
  background: 'linear-gradient(150deg, rgba(12, 18, 34, 0.88) 0%, rgba(6, 9, 18, 0.94) 100%)',
  border: '1px solid rgba(34, 211, 238, 0.24)',
  boxShadow: '0 20px 55px rgba(0, 0, 0, 0.45)',
  backdropFilter: 'blur(16px)',
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
  overflow: 'hidden',
});

export const cardAmbientGlow = style({
  position: 'absolute',
  inset: 0,
  background: 'radial-gradient(circle at 12% 10%, rgba(34, 211, 238, 0.14), rgba(99, 102, 241, 0.08) 45%, transparent 72%)',
  pointerEvents: 'none',
});

export const cardMetaRow = style({
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '0.75rem',
});

export const monoLabel = style({
  fontFamily: vars.font.code,
  fontSize: '0.72rem',
  letterSpacing: '0.14em',
  textTransform: 'uppercase',
  color: vars.colors.cyberTurquoise,
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.45rem',
});

export const copyPillButton = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.4rem',
  padding: '0.38rem 0.75rem',
  borderRadius: '8px',
  fontFamily: vars.font.code,
  fontSize: '0.72rem',
  color: '#e2e8f0',
  background: 'rgba(255, 255, 255, 0.04)',
  border: '1px solid rgba(148, 163, 184, 0.22)',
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

export const emailAnchor = style({
  position: 'relative',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '0.75rem',
  fontSize: 'clamp(1.02rem, 1.8vw, 1.28rem)',
  fontWeight: 700,
  color: vars.colors.pureWhite,
  textDecoration: 'none',
  wordBreak: 'break-all',
  padding: '0.35rem 0',
  transition: 'color 0.25s ease',
  selectors: {
    '&:hover': {
      color: vars.colors.cyberTurquoise,
    },
    '&:focus-visible': {
      outline: `2px solid ${vars.colors.cyberTurquoise}`,
      outlineOffset: '4px',
      borderRadius: '6px',
    },
  },
});

/* ── Telemetry Sub-grid (Phone + Location) ── */

export const telemetryPair = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: '1rem',
  '@media': {
    '(max-width: 540px)': {
      gridTemplateColumns: '1fr',
    },
  },
});

export const telemetryTile = style({
  borderRadius: '18px',
  padding: '1.2rem 1.25rem',
  background: 'rgba(8, 12, 22, 0.78)',
  border: '1px solid rgba(148, 163, 184, 0.16)',
  backdropFilter: 'blur(12px)',
  display: 'flex',
  flexDirection: 'column',
  gap: '0.55rem',
  justifyContent: 'space-between',
  transition: 'border-color 0.25s ease',
  selectors: {
    '&:hover': {
      borderColor: 'rgba(99, 102, 241, 0.42)',
    },
  },
});

export const tileValueLink = style({
  fontSize: '1.02rem',
  fontWeight: 600,
  color: vars.colors.pureWhite,
  textDecoration: 'none',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.45rem',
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

export const tileValueText = style({
  fontSize: '1.02rem',
  fontWeight: 600,
  color: vars.colors.pureWhite,
});

export const tileSubtext = style({
  fontFamily: vars.font.code,
  fontSize: '0.72rem',
  color: vars.colors.slateGray,
  letterSpacing: '0.04em',
});

/* ── Social Portals ── */

export const socialGrid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  gap: '0.9rem',
  '@media': {
    '(max-width: 540px)': {
      gridTemplateColumns: '1fr',
    },
  },
});

export const socialPortal = style({
  position: 'relative',
  borderRadius: '16px',
  padding: '1.05rem 1.1rem',
  background: 'rgba(8, 12, 22, 0.78)',
  border: '1px solid rgba(148, 163, 184, 0.16)',
  textDecoration: 'none',
  display: 'flex',
  flexDirection: 'column',
  gap: '0.7rem',
  transition: 'transform 0.25s ease, border-color 0.25s ease, background-color 0.25s ease, box-shadow 0.25s ease',
  selectors: {
    '&:hover': {
      transform: 'translateY(-3px)',
      borderColor: 'rgba(34, 211, 238, 0.45)',
      backgroundColor: 'rgba(15, 23, 42, 0.9)',
      boxShadow: '0 14px 32px rgba(0, 0, 0, 0.42)',
    },
    '&:focus-visible': {
      outline: `2px solid ${vars.colors.cyberTurquoise}`,
      outlineOffset: '2px',
    },
  },
});

export const socialPortalTop = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  color: vars.colors.pureWhite,
});

export const socialPortalName = style({
  fontSize: '0.94rem',
  fontWeight: 600,
  color: vars.colors.pureWhite,
});

export const socialPortalHandle = style({
  fontFamily: vars.font.code,
  fontSize: '0.7rem',
  color: vars.colors.slateGray,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
});

/* ── Right Plane: Signal Dispatch Console ── */

export const consoleShell = style({
  perspective: '1100px',
  display: 'flex',
});

export const consoleCard = style({
  position: 'relative',
  width: '100%',
  borderRadius: '24px',
  padding: 'clamp(1.5rem, 3vw, 2.25rem)',
  background: 'linear-gradient(160deg, rgba(11, 16, 30, 0.9) 0%, rgba(5, 7, 13, 0.96) 100%)',
  border: '1px solid rgba(148, 163, 184, 0.18)',
  boxShadow: '0 28px 70px rgba(0, 0, 0, 0.55)',
  backdropFilter: 'blur(18px)',
  transformStyle: 'preserve-3d',
  display: 'flex',
  flexDirection: 'column',
  gap: '1.25rem',
  overflow: 'hidden',
});

export const consoleHeader = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '0.75rem',
  paddingBottom: '0.9rem',
  borderBottom: '1px solid rgba(148, 163, 184, 0.14)',
});

export const consoleTitle = style({
  margin: 0,
  fontSize: '1.2rem',
  fontWeight: 700,
  color: vars.colors.pureWhite,
});

export const topicRow = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '0.45rem',
});

export const topicChip = style({
  padding: '0.4rem 0.8rem',
  borderRadius: '999px',
  fontFamily: vars.font.code,
  fontSize: '0.72rem',
  color: vars.colors.slateGray,
  background: 'rgba(255, 255, 255, 0.03)',
  border: '1px solid rgba(148, 163, 184, 0.18)',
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

export const topicChipActive = style({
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

export const dispatchForm = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
  flex: 1,
});

export const fieldRow = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: '0.9rem',
  '@media': {
    '(max-width: 540px)': {
      gridTemplateColumns: '1fr',
    },
  },
});

export const fieldGroup = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.42rem',
});

export const fieldLabel = style({
  fontFamily: vars.font.code,
  fontSize: '0.72rem',
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  color: vars.colors.slateGray,
});

export const textInput = style({
  width: '100%',
  boxSizing: 'border-box',
  padding: '0.82rem 0.95rem',
  borderRadius: '10px',
  background: 'rgba(5, 8, 16, 0.85)',
  border: '1px solid rgba(148, 163, 184, 0.2)',
  color: vars.colors.pureWhite,
  fontFamily: vars.font.body,
  fontSize: '0.94rem',
  transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
  selectors: {
    '&::placeholder': {
      color: 'rgba(148, 163, 184, 0.45)',
    },
    '&:focus': {
      outline: 'none',
      borderColor: vars.colors.cyberTurquoise,
      boxShadow: '0 0 0 3px rgba(34, 211, 238, 0.14)',
    },
  },
});

export const textArea = style([
  textInput,
  {
    minHeight: '116px',
    resize: 'vertical',
    lineHeight: 1.6,
  },
]);

export const formError = style({
  margin: 0,
  fontFamily: vars.font.code,
  fontSize: '0.76rem',
  color: '#fb7185',
});

export const formFooter = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '0.85rem',
  marginTop: 'auto',
  paddingTop: '0.35rem',
});

export const submitCta = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.6rem',
  padding: '0.92rem 1.7rem',
  borderRadius: '12px',
  border: 'none',
  fontFamily: vars.font.body,
  fontWeight: 700,
  fontSize: '0.94rem',
  color: '#050505',
  background: `linear-gradient(135deg, ${vars.colors.cyberTurquoise} 0%, #818cf8 100%)`,
  boxShadow: '0 10px 28px rgba(34, 211, 238, 0.22)',
  cursor: 'pointer',
  transition: 'box-shadow 0.25s ease, transform 0.25s ease',
  selectors: {
    '&:hover': {
      boxShadow: '0 14px 36px rgba(34, 211, 238, 0.34)',
      transform: 'translateY(-1px)',
    },
    '&:focus-visible': {
      outline: `2px solid ${vars.colors.pureWhite}`,
      outlineOffset: '3px',
    },
  },
});

export const statusNotice = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '0.75rem',
  padding: '0.85rem 1rem',
  borderRadius: '12px',
  background: 'rgba(34, 211, 238, 0.08)',
  border: '1px solid rgba(34, 211, 238, 0.28)',
  color: '#e2e8f0',
  fontSize: '0.84rem',
  lineHeight: 1.5,
});
