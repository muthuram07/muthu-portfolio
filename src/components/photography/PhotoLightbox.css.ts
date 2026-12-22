import { style } from '@vanilla-extract/css';
import { vars } from '../../styles/theme.css';

export const backdrop = style({
  position: 'fixed',
  inset: 0,
  zIndex: 1200,
  background: 'rgba(3, 4, 8, 0.94)',
  backdropFilter: 'blur(24px)',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  padding: 'clamp(1rem, 3vw, 2rem)',
  boxSizing: 'border-box',
});

export const topBar = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '1rem',
  maxWidth: '1320px',
  width: '100%',
  margin: '0 auto',
});

export const telemetryMeta = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.75rem',
  flexWrap: 'wrap',
});

export const indexBadge = style({
  fontFamily: vars.font.code,
  fontSize: '0.75rem',
  letterSpacing: '0.14em',
  color: vars.colors.cyberTurquoise,
  padding: '0.35rem 0.72rem',
  borderRadius: '999px',
  background: 'rgba(10, 15, 28, 0.8)',
  border: '1px solid rgba(34, 211, 238, 0.28)',
});

export const collectionBadge = style({
  fontFamily: vars.font.code,
  fontSize: '0.72rem',
  letterSpacing: '0.1em',
  textTransform: 'uppercase',
  color: '#cbd5e1',
  padding: '0.34rem 0.7rem',
  borderRadius: '999px',
  background: 'rgba(99, 102, 241, 0.14)',
  border: '1px solid rgba(99, 102, 241, 0.3)',
});

export const closeBtn = style({
  width: '42px',
  height: '42px',
  padding: 0,
  borderRadius: '11px',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'rgba(12, 18, 34, 0.88)',
  border: '1px solid rgba(148, 163, 184, 0.25)',
  color: vars.colors.pureWhite,
  cursor: 'pointer',
  boxShadow: 'none',
  transition: 'border-color 0.2s ease, color 0.2s ease, background-color 0.2s ease',
  selectors: {
    '&:hover': {
      borderColor: vars.colors.cyberTurquoise,
      color: vars.colors.cyberTurquoise,
      backgroundColor: 'rgba(34, 211, 238, 0.1)',
      boxShadow: 'none',
    },
    '&:focus-visible': {
      outline: `2px solid ${vars.colors.cyberTurquoise}`,
      outlineOffset: '2px',
    },
  },
});

export const stage = style({
  position: 'relative',
  flex: 1,
  minHeight: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  maxWidth: '1320px',
  width: '100%',
  margin: '1rem auto',
});

export const frameShell = style({
  position: 'relative',
  maxWidth: '100%',
  maxHeight: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '16px',
  padding: '6px',
  background: 'linear-gradient(145deg, rgba(34, 211, 238, 0.2), rgba(99, 102, 241, 0.14))',
  boxShadow: '0 32px 90px rgba(0, 0, 0, 0.78)',
});

export const photoImg = style({
  display: 'block',
  maxWidth: 'min(88vw, 1140px)',
  maxHeight: '72vh',
  width: 'auto',
  height: 'auto',
  objectFit: 'contain',
  borderRadius: '12px',
  background: '#050505',
  userSelect: 'none',
});

export const navArrow = style({
  position: 'absolute',
  top: '50%',
  transform: 'translateY(-50%)',
  width: '46px',
  height: '46px',
  padding: 0,
  borderRadius: '12px',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'rgba(8, 12, 22, 0.85)',
  border: '1px solid rgba(148, 163, 184, 0.25)',
  color: vars.colors.pureWhite,
  cursor: 'pointer',
  boxShadow: '0 12px 30px rgba(0, 0, 0, 0.45)',
  transition: 'border-color 0.2s ease, color 0.2s ease, transform 0.2s ease',
  zIndex: 2,
  selectors: {
    '&:hover': {
      borderColor: vars.colors.cyberTurquoise,
      color: vars.colors.cyberTurquoise,
      transform: 'translateY(-50%) scale(1.05)',
      boxShadow: '0 14px 32px rgba(34, 211, 238, 0.18)',
    },
    '&:focus-visible': {
      outline: `2px solid ${vars.colors.cyberTurquoise}`,
      outlineOffset: '2px',
    },
  },
  '@media': {
    '(max-width: 720px)': {
      width: '38px',
      height: '38px',
    },
  },
});

export const navPrev = style({
  left: '0.5rem',
});

export const navNext = style({
  right: '0.5rem',
});

export const bottomBar = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '0.75rem 1.5rem',
  maxWidth: '1320px',
  width: '100%',
  margin: '0 auto',
  paddingTop: '0.75rem',
  borderTop: '1px solid rgba(148, 163, 184, 0.14)',
});

export const photoTitle = style({
  margin: 0,
  fontFamily: vars.font.body,
  fontSize: 'clamp(1rem, 2vw, 1.25rem)',
  fontWeight: 700,
  color: vars.colors.pureWhite,
  letterSpacing: '-0.02em',
});

export const captionHint = style({
  fontFamily: vars.font.code,
  fontSize: '0.74rem',
  color: vars.colors.slateGray,
  letterSpacing: '0.06em',
});
