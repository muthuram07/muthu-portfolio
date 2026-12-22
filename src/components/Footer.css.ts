import { style } from '@vanilla-extract/css';
import { vars } from '../styles/theme.css';

export const footerRoot = style({
  position: 'relative',
  padding: 'clamp(3.5rem, 6vh, 5rem) clamp(1.25rem, 5vw, 4.5rem) 2.25rem',
  overflow: 'hidden',
  background: 'linear-gradient(to bottom, rgba(5, 5, 5, 0.4) 0%, #030408 100%)',
  zIndex: 1,
});

export const topHorizonLine = style({
  position: 'absolute',
  top: 0,
  left: '50%',
  transform: 'translateX(-50%)',
  width: 'min(1160px, 90vw)',
  height: '1px',
  background: `linear-gradient(90deg, transparent 0%, rgba(99, 102, 241, 0.36) 28%, rgba(34, 211, 238, 0.55) 50%, rgba(99, 102, 241, 0.36) 72%, transparent 100%)`,
  pointerEvents: 'none',
});

export const watermarkLayer = style({
  position: 'absolute',
  left: '50%',
  bottom: '-0.18em',
  transform: 'translateX(-50%)',
  fontFamily: vars.font.body,
  fontWeight: 800,
  fontSize: 'clamp(4.2rem, 15vw, 12.5rem)',
  lineHeight: 0.85,
  letterSpacing: '-0.05em',
  color: 'transparent',
  WebkitTextStroke: '1px rgba(148, 163, 184, 0.08)',
  whiteSpace: 'nowrap',
  pointerEvents: 'none',
  userSelect: 'none',
  zIndex: 0,
});

export const footerContainer = style({
  position: 'relative',
  zIndex: 1,
  maxWidth: '1260px',
  margin: '0 auto',
  display: 'flex',
  flexDirection: 'column',
  gap: '2.75rem',
});

export const footerGrid = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1.35fr) minmax(0, 1fr) minmax(0, 1fr)',
  gap: 'clamp(1.75rem, 4vw, 3rem)',
  alignItems: 'start',
  '@media': {
    '(max-width: 860px)': {
      gridTemplateColumns: '1fr',
      gap: '2rem',
    },
  },
});

export const brandColumn = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: '0.9rem',
});

export const brandRow = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.75rem',
});

export const brandEmblem = style({
  width: '38px',
  height: '38px',
  borderRadius: '11px',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'rgba(99, 102, 241, 0.14)',
  border: '1px solid rgba(34, 211, 238, 0.34)',
});

export const brandTitle = style({
  fontSize: '1.15rem',
  fontWeight: 700,
  color: vars.colors.pureWhite,
  letterSpacing: '-0.02em',
});

export const brandTagline = style({
  margin: 0,
  fontSize: '0.94rem',
  lineHeight: 1.7,
  color: vars.colors.slateGray,
  maxWidth: '38ch',
});

export const tamilOutro = style({
  fontFamily: "'Noto Sans Tamil', sans-serif",
  fontSize: '0.88rem',
  color: 'rgba(34, 211, 238, 0.65)',
  letterSpacing: '0.06em',
});

export const columnHeading = style({
  margin: '0 0 0.85rem 0',
  fontFamily: vars.font.code,
  fontSize: '0.74rem',
  letterSpacing: '0.14em',
  textTransform: 'uppercase',
  color: vars.colors.cyberTurquoise,
});

export const navGrid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: '0.55rem 1.25rem',
});

export const footerLink = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.35rem',
  fontSize: '0.92rem',
  color: '#cbd5e1',
  textDecoration: 'none',
  transition: 'color 0.2s ease, transform 0.2s ease',
  selectors: {
    '&:hover': {
      color: vars.colors.cyberTurquoise,
      transform: 'translateX(3px)',
    },
    '&:focus-visible': {
      outline: `2px solid ${vars.colors.cyberTurquoise}`,
      outlineOffset: '3px',
      borderRadius: '4px',
    },
  },
});

export const connectColumn = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: '0.6rem',
});

export const backToTopBtn = style({
  marginTop: '0.75rem',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.55rem',
  padding: '0.62rem 1.15rem',
  borderRadius: '999px',
  fontFamily: vars.font.code,
  fontSize: '0.74rem',
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  color: vars.colors.pureWhite,
  background: 'rgba(12, 18, 34, 0.85)',
  border: '1px solid rgba(34, 211, 238, 0.3)',
  cursor: 'pointer',
  boxShadow: 'none',
  transition: 'border-color 0.2s ease, background-color 0.2s ease, transform 0.2s ease',
  selectors: {
    '&:hover': {
      borderColor: vars.colors.cyberTurquoise,
      backgroundColor: 'rgba(34, 211, 238, 0.1)',
      transform: 'translateY(-2px)',
      boxShadow: '0 8px 24px rgba(34, 211, 238, 0.16)',
    },
    '&:focus-visible': {
      outline: `2px solid ${vars.colors.cyberTurquoise}`,
      outlineOffset: '2px',
    },
  },
});

export const bottomBar = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '0.75rem 1.5rem',
  paddingTop: '1.5rem',
  borderTop: '1px solid rgba(148, 163, 184, 0.14)',
  fontFamily: vars.font.code,
  fontSize: '0.74rem',
  color: vars.colors.slateGray,
});
