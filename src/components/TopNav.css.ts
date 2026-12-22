import { style } from '@vanilla-extract/css';
import { vars } from '../styles/theme.css';

export const navWrapper = style({
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  zIndex: 1000,
  padding: '0.75rem clamp(1rem, 4vw, 3rem)',
  pointerEvents: 'none',
  transition: 'padding 0.35s ease',
});

export const navWrapperScrolled = style({
  padding: '0.65rem clamp(1rem, 4vw, 3rem)',
});

export const navShell = style({
  position: 'relative',
  maxWidth: '1260px',
  margin: '0 auto',
  height: '64px',
  padding: '0 1.25rem',
  borderRadius: '16px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '1rem',
  pointerEvents: 'auto',
  background: 'rgba(5, 5, 5, 0.25)',
  border: '1px solid rgba(148, 163, 184, 0.08)',
  backdropFilter: 'blur(8px)',
  transition: 'background-color 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease, backdrop-filter 0.35s ease',
  overflow: 'hidden',
});

export const navShellScrolled = style({
  background: 'rgba(7, 10, 19, 0.82)',
  border: '1px solid rgba(34, 211, 238, 0.22)',
  boxShadow: '0 16px 44px rgba(0, 0, 0, 0.52)',
  backdropFilter: 'blur(18px)',
});

export const scrollProgressTrack = style({
  position: 'absolute',
  left: 0,
  right: 0,
  bottom: 0,
  height: '2px',
  background: 'rgba(148, 163, 184, 0.08)',
  pointerEvents: 'none',
});

export const scrollProgressBar = style({
  width: '100%',
  height: '100%',
  transformOrigin: 'left center',
  background: `linear-gradient(90deg, ${vars.colors.electricIndigo}, ${vars.colors.cyberTurquoise})`,
});

export const brandLink = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.65rem',
  color: vars.colors.pureWhite,
  textDecoration: 'none',
  fontWeight: 800,
  fontSize: '1.15rem',
  letterSpacing: '-0.03em',
  flexShrink: 0,
  selectors: {
    '&:hover': {
      color: vars.colors.pureWhite,
    },
    '&:focus-visible': {
      outline: `2px solid ${vars.colors.cyberTurquoise}`,
      outlineOffset: '4px',
      borderRadius: '8px',
    },
  },
});

export const brandMark = style({
  width: '32px',
  height: '32px',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '9px',
  background: 'rgba(99, 102, 241, 0.14)',
  border: '1px solid rgba(34, 211, 238, 0.35)',
  boxShadow: '0 0 18px rgba(34, 211, 238, 0.18)',
});

export const brandCode = style({
  fontFamily: vars.font.code,
  fontSize: '0.7rem',
  color: vars.colors.cyberTurquoise,
  letterSpacing: '0.08em',
  '@media': {
    '(max-width: 1024px)': {
      display: 'none',
    },
  },
});

export const desktopNavGroup = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.35rem',
  '@media': {
    '(max-width: 900px)': {
      display: 'none',
    },
  },
});

export const navList = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.2rem',
  listStyle: 'none',
  margin: 0,
  padding: 0,
});

export const navLink = style({
  position: 'relative',
  display: 'inline-flex',
  alignItems: 'center',
  padding: '0.48rem 0.78rem',
  borderRadius: '10px',
  fontFamily: vars.font.body,
  fontSize: '0.88rem',
  fontWeight: 500,
  color: '#cbd5e1',
  textDecoration: 'none',
  transition: 'color 0.2s ease, background-color 0.2s ease',
  selectors: {
    '&:hover': {
      color: vars.colors.pureWhite,
      backgroundColor: 'rgba(255, 255, 255, 0.04)',
    },
    '&:focus-visible': {
      outline: `2px solid ${vars.colors.cyberTurquoise}`,
      outlineOffset: '2px',
    },
  },
});

export const navLinkActive = style({
  color: vars.colors.pureWhite,
});

export const photoNavLink = style([
  navLink,
  {
    gap: '0.38rem',
    color: '#e2e8f0',
  },
]);

export const navActivePill = style({
  position: 'absolute',
  inset: 0,
  borderRadius: '10px',
  background: 'rgba(34, 211, 238, 0.1)',
  border: '1px solid rgba(34, 211, 238, 0.26)',
  zIndex: -1,
});

export const externalGroup = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.45rem',
  marginLeft: '0.65rem',
  paddingLeft: '0.75rem',
  borderLeft: '1px solid rgba(148, 163, 184, 0.18)',
});

export const externalLink = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.32rem',
  padding: '0.42rem 0.78rem',
  borderRadius: '9px',
  fontFamily: vars.font.code,
  fontSize: '0.74rem',
  letterSpacing: '0.04em',
  color: '#e2e8f0',
  background: 'rgba(255, 255, 255, 0.04)',
  border: '1px solid rgba(148, 163, 184, 0.18)',
  textDecoration: 'none',
  transition: 'border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease',
  selectors: {
    '&:hover': {
      color: vars.colors.cyberTurquoise,
      borderColor: 'rgba(34, 211, 238, 0.45)',
      backgroundColor: 'rgba(34, 211, 238, 0.08)',
    },
    '&:focus-visible': {
      outline: `2px solid ${vars.colors.cyberTurquoise}`,
      outlineOffset: '2px',
    },
  },
});

export const hamburgerButton = style({
  display: 'none',
  alignItems: 'center',
  justifyContent: 'center',
  width: '40px',
  height: '40px',
  padding: 0,
  borderRadius: '10px',
  background: 'rgba(255, 255, 255, 0.04)',
  border: '1px solid rgba(148, 163, 184, 0.22)',
  color: vars.colors.pureWhite,
  cursor: 'pointer',
  boxShadow: 'none',
  selectors: {
    '&:hover': {
      borderColor: vars.colors.cyberTurquoise,
      boxShadow: 'none',
    },
    '&:focus-visible': {
      outline: `2px solid ${vars.colors.cyberTurquoise}`,
      outlineOffset: '2px',
    },
  },
  '@media': {
    '(max-width: 900px)': {
      display: 'inline-flex',
    },
  },
});

export const mobileOverlay = style({
  position: 'fixed',
  inset: 0,
  zIndex: 1001,
  background: 'rgba(5, 7, 14, 0.94)',
  backdropFilter: 'blur(22px)',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  padding: '1.5rem 1.5rem 2.5rem',
});

export const mobileHeader = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
});

export const mobileList = style({
  listStyle: 'none',
  margin: 0,
  padding: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
});

export const mobileItemLink = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '0.9rem 0.75rem',
  borderBottom: '1px solid rgba(148, 163, 184, 0.14)',
  fontSize: '1.5rem',
  fontWeight: 700,
  letterSpacing: '-0.02em',
  color: vars.colors.pureWhite,
  textDecoration: 'none',
  selectors: {
    '&:hover': {
      color: vars.colors.cyberTurquoise,
    },
  },
});

export const mobileItemIndex = style({
  fontFamily: vars.font.code,
  fontSize: '0.8rem',
  color: vars.colors.cyberTurquoise,
  marginRight: '0.85rem',
});

export const mobileExternalRow = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: '0.85rem',
});
