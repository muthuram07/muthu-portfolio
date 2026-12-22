import { style, keyframes } from '@vanilla-extract/css';
import { vars } from '../styles/theme.css';

const beaconPulse = keyframes({
  '0%, 100%': {
    opacity: 1,
    transform: 'scale(1)',
    boxShadow: `0 0 0 0 rgba(34, 211, 238, 0.55)`,
  },
  '50%': {
    opacity: 0.75,
    transform: 'scale(1.15)',
    boxShadow: `0 0 0 6px rgba(34, 211, 238, 0)`,
  },
});

const floatNodeA = keyframes({
  '0%, 100%': { transform: 'translate3d(0, 0px, 72px)' },
  '50%': { transform: 'translate3d(0, -8px, 72px)' },
});

const floatNodeB = keyframes({
  '0%, 100%': { transform: 'translate3d(0, 0px, 84px)' },
  '50%': { transform: 'translate3d(0, 7px, 84px)' },
});

const scrollLine = keyframes({
  '0%': { transform: 'translateY(-100%)', opacity: 0 },
  '40%': { opacity: 1 },
  '100%': { transform: 'translateY(220%)', opacity: 0 },
});

export const heroSection = style({
  position: 'relative',
  minHeight: '100vh',
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  padding: 'calc(80px + clamp(1.5rem, 4vh, 3.5rem)) clamp(1.25rem, 5vw, 4.5rem) clamp(4.5rem, 8vh, 6rem)',
  overflow: 'hidden',
  zIndex: 1,
  boxSizing: 'border-box',
  '@media': {
    '(max-width: 960px)': {
      minHeight: 'auto',
      paddingTop: 'calc(80px + 1.5rem)',
      paddingBottom: '4.5rem',
    },
  },
});

export const horizonMask = style({
  position: 'absolute',
  left: 0,
  right: 0,
  bottom: 0,
  height: '130px',
  background: 'linear-gradient(to bottom, rgba(5, 5, 5, 0) 0%, rgba(5, 5, 5, 0.82) 72%, #050505 100%)',
  pointerEvents: 'none',
  zIndex: 2,
});

export const heroContainer = style({
  position: 'relative',
  zIndex: 3,
  width: '100%',
  maxWidth: '1260px',
  margin: '0 auto',
});

export const heroGrid = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1.15fr) minmax(0, 0.85fr)',
  alignItems: 'center',
  gap: 'clamp(2rem, 4.5vw, 4.5rem)',
  '@media': {
    '(max-width: 960px)': {
      gridTemplateColumns: '1fr',
      gap: '2.75rem',
    },
  },
});

export const editorialColumn = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: '1.5rem',
  minWidth: 0,
});

export const eyebrowRow = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '0.85rem',
});

export const coordBadge = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.6rem',
  fontFamily: vars.font.code,
  fontSize: '0.76rem',
  letterSpacing: '0.14em',
  textTransform: 'uppercase',
  color: vars.colors.cyberTurquoise,
  padding: '0.42rem 0.85rem',
  borderRadius: '999px',
  background: 'rgba(10, 15, 28, 0.72)',
  border: '1px solid rgba(34, 211, 238, 0.24)',
});

export const beaconDot = style({
  width: '7px',
  height: '7px',
  borderRadius: '50%',
  backgroundColor: vars.colors.cyberTurquoise,
  animation: `${beaconPulse} 2.6s ease-in-out infinite`,
  flexShrink: 0,
});

export const tamilSignature = style({
  fontFamily: "'Noto Sans Tamil', sans-serif",
  fontSize: '0.88rem',
  letterSpacing: '0.08em',
  color: 'rgba(148, 163, 184, 0.55)',
  userSelect: 'none',
});

export const headlineWrap = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.15rem',
  width: '100%',
});

export const heroTitle = style({
  margin: 0,
  fontFamily: vars.font.body,
  fontWeight: 800,
  fontSize: 'clamp(2.75rem, 6.4vw, 5.4rem)',
  lineHeight: 0.96,
  letterSpacing: '-0.045em',
  color: vars.colors.pureWhite,
});

export const titlePrimary = style({
  display: 'block',
  color: vars.colors.pureWhite,
});

export const titleOutline = style({
  display: 'block',
  color: 'transparent',
  WebkitTextStroke: '1.5px rgba(255, 255, 255, 0.42)',
  backgroundImage: `linear-gradient(100deg, ${vars.colors.pureWhite} 0%, ${vars.colors.cyberTurquoise} 35%, rgba(255, 255, 255, 0) 54%, rgba(255, 255, 255, 0) 100%)`,
  backgroundClip: 'text',
  WebkitBackgroundClip: 'text',
  backgroundSize: '230% 100%',
  backgroundPosition: '100% 0',
  transition: 'background-position 0.65s cubic-bezier(0.16, 1, 0.3, 1), -webkit-text-stroke-color 0.4s ease',
  selectors: {
    [`${headlineWrap}:hover &`]: {
      backgroundPosition: '0% 0',
      WebkitTextStroke: '1.5px rgba(34, 211, 238, 0.72)',
    },
  },
});

export const roleSignature = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '0.75rem',
  marginTop: '0.65rem',
  fontFamily: vars.font.code,
  fontSize: 'clamp(0.85rem, 1.3vw, 0.98rem)',
  color: '#cbd5e1',
  letterSpacing: '0.02em',
});

export const roleIndex = style({
  color: vars.colors.electricIndigo,
  fontWeight: 600,
});

export const lensContainer = style({
  width: '100%',
  maxWidth: '580px',
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
  paddingTop: '0.35rem',
});

export const lensTabList = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '0.5rem',
  borderBottom: '1px solid rgba(148, 163, 184, 0.14)',
  paddingBottom: '0.5rem',
});

export const lensTab = style({
  position: 'relative',
  background: 'transparent',
  border: 'none',
  padding: '0.45rem 0.85rem',
  borderRadius: '8px',
  cursor: 'pointer',
  fontFamily: vars.font.code,
  fontSize: '0.8rem',
  letterSpacing: '0.04em',
  color: vars.colors.slateGray,
  transition: 'color 0.25s ease',
  boxShadow: 'none',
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

export const lensTabActive = style({
  color: vars.colors.pureWhite,
});

export const lensTabIndicator = style({
  position: 'absolute',
  left: 0,
  right: 0,
  bottom: '-0.55rem',
  height: '2px',
  borderRadius: '999px',
  background: `linear-gradient(90deg, ${vars.colors.cyberTurquoise}, ${vars.colors.electricIndigo})`,
});

export const lensStatementWrap = style({
  minHeight: '5.4rem',
  display: 'flex',
  alignItems: 'flex-start',
  '@media': {
    '(max-width: 540px)': {
      minHeight: '6.6rem',
    },
  },
});

export const lensStatement = style({
  margin: 0,
  fontSize: 'clamp(0.98rem, 1.45vw, 1.12rem)',
  lineHeight: 1.75,
  color: '#cbd5e1',
  maxWidth: '54ch',
});

export const ctaRow = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '1rem',
  marginTop: '0.25rem',
});

export const primaryCta = style({
  position: 'relative',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.65rem',
  padding: '0.92rem 1.75rem',
  borderRadius: '12px',
  fontWeight: 700,
  fontSize: '0.95rem',
  letterSpacing: '0.01em',
  color: '#050505',
  background: `linear-gradient(135deg, ${vars.colors.cyberTurquoise} 0%, #818cf8 100%)`,
  boxShadow: '0 10px 30px rgba(34, 211, 238, 0.2)',
  textDecoration: 'none',
  transition: 'box-shadow 0.25s ease, transform 0.25s ease',
  selectors: {
    '&:hover': {
      color: '#050505',
      boxShadow: '0 14px 38px rgba(34, 211, 238, 0.34)',
    },
    '&:focus-visible': {
      outline: `2px solid ${vars.colors.pureWhite}`,
      outlineOffset: '3px',
    },
  },
});

export const secondaryCta = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.55rem',
  padding: '0.9rem 1.5rem',
  borderRadius: '12px',
  fontWeight: 600,
  fontSize: '0.94rem',
  color: vars.colors.pureWhite,
  background: 'rgba(15, 23, 42, 0.52)',
  border: '1px solid rgba(148, 163, 184, 0.24)',
  textDecoration: 'none',
  transition: 'border-color 0.25s ease, background-color 0.25s ease, transform 0.25s ease',
  selectors: {
    '&:hover': {
      color: vars.colors.pureWhite,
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

export const socialGroup = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.55rem',
  marginLeft: '0.25rem',
  '@media': {
    '(max-width: 540px)': {
      marginLeft: 0,
      width: '100%',
      paddingTop: '0.25rem',
    },
  },
});

export const socialIconLink = style({
  width: '42px',
  height: '42px',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '10px',
  color: vars.colors.slateGray,
  background: 'rgba(255, 255, 255, 0.02)',
  border: '1px solid rgba(148, 163, 184, 0.16)',
  transition: 'color 0.2s ease, border-color 0.2s ease, transform 0.2s ease, background-color 0.2s ease',
  selectors: {
    '&:hover': {
      color: vars.colors.cyberTurquoise,
      borderColor: 'rgba(34, 211, 238, 0.45)',
      backgroundColor: 'rgba(34, 211, 238, 0.07)',
      transform: 'translateY(-2px)',
    },
    '&:focus-visible': {
      outline: `2px solid ${vars.colors.cyberTurquoise}`,
      outlineOffset: '2px',
    },
  },
});

/* ── 3D Orbital Core Stage ── */

export const orbitalStage = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  perspective: '1150px',
  width: '100%',
  padding: '0.5rem 0 1.5rem',
});

export const orbitalAssembly = style({
  position: 'relative',
  width: 'clamp(275px, 34vw, 410px)',
  height: 'clamp(275px, 34vw, 410px)',
  transformStyle: 'preserve-3d',
  cursor: 'pointer',
  outline: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  userSelect: 'none',
  WebkitTapHighlightColor: 'transparent',
  selectors: {
    '&:focus-visible': {
      outline: `2px solid ${vars.colors.cyberTurquoise}`,
      outlineOffset: '10px',
      borderRadius: '50%',
    },
  },
  '@media': {
    '(max-width: 960px)': {
      width: 'clamp(260px, 68vw, 340px)',
      height: 'clamp(260px, 68vw, 340px)',
    },
  },
});

export const orbitalAura = style({
  position: 'absolute',
  inset: '-14%',
  borderRadius: '50%',
  filter: 'blur(26px)',
  transform: 'translateZ(-40px)',
  transition: 'background 0.6s ease',
  pointerEvents: 'none',
});

export const layerDial = style({
  position: 'absolute',
  inset: 0,
  transform: 'translateZ(0px)',
  pointerEvents: 'none',
});

export const dialSvg = style({
  width: '100%',
  height: '100%',
  display: 'block',
});

export const gyroPlaneOne = style({
  position: 'absolute',
  inset: '11%',
  transform: 'translateZ(24px) rotateX(64deg) rotateY(-22deg)',
  transformStyle: 'preserve-3d',
  pointerEvents: 'none',
});

export const gyroPlaneTwo = style({
  position: 'absolute',
  inset: '15%',
  transform: 'translateZ(34px) rotateX(-58deg) rotateY(28deg)',
  transformStyle: 'preserve-3d',
  pointerEvents: 'none',
});

export const gyroRingOne = style({
  position: 'absolute',
  inset: 0,
  borderRadius: '50%',
  border: '1px solid rgba(99, 102, 241, 0.4)',
  pointerEvents: 'none',
  transition: 'border-color 0.5s ease',
});

export const gyroRingTwo = style({
  position: 'absolute',
  inset: 0,
  borderRadius: '50%',
  border: '1px dashed rgba(34, 211, 238, 0.38)',
  pointerEvents: 'none',
  transition: 'border-color 0.5s ease',
});

export const orbitalSatellite = style({
  position: 'absolute',
  top: '-4px',
  left: '50%',
  width: '8px',
  height: '8px',
  borderRadius: '50%',
  transform: 'translateX(-50%)',
});

export const orbitalSatelliteAlt = style({
  position: 'absolute',
  bottom: '-4px',
  left: '50%',
  width: '7px',
  height: '7px',
  borderRadius: '50%',
  transform: 'translateX(-50%)',
});

export const apertureFrame = style({
  position: 'relative',
  width: '62%',
  height: '62%',
  transform: 'translateZ(52px)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  transformStyle: 'preserve-3d',
});

export const apertureSvg = style({
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
  pointerEvents: 'none',
});

export const obsidianCore = style({
  position: 'relative',
  width: '60%',
  height: '60%',
  borderRadius: '50%',
  background: 'radial-gradient(circle at 35% 30%, #111827 0%, #06080f 65%, #030408 100%)',
  border: '1px solid rgba(148, 163, 184, 0.24)',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '0.2rem',
  transition: 'border-color 0.35s ease, box-shadow 0.35s ease',
  overflow: 'hidden',
});

export const tamilWatermark = style({
  position: 'absolute',
  fontFamily: "'Noto Sans Tamil', sans-serif",
  fontSize: '4.4rem',
  fontWeight: 700,
  color: 'rgba(99, 102, 241, 0.09)',
  lineHeight: 1,
  pointerEvents: 'none',
  userSelect: 'none',
});

export const prismMark = style({
  position: 'relative',
  width: '48%',
  height: '48%',
  zIndex: 1,
});

export const coreCode = style({
  position: 'relative',
  zIndex: 1,
  fontFamily: vars.font.code,
  fontSize: '0.62rem',
  letterSpacing: '0.16em',
  color: vars.colors.slateGray,
  '@media': {
    '(max-width: 540px)': {
      fontSize: '0.54rem',
    },
  },
});

export const floatingNode = style({
  position: 'absolute',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.45rem',
  padding: '0.38rem 0.72rem',
  borderRadius: '8px',
  fontFamily: vars.font.code,
  fontSize: '0.7rem',
  letterSpacing: '0.03em',
  color: '#e2e8f0',
  background: 'rgba(8, 12, 22, 0.82)',
  border: '1px solid rgba(148, 163, 184, 0.2)',
  backdropFilter: 'blur(10px)',
  whiteSpace: 'nowrap',
  pointerEvents: 'none',
  boxShadow: '0 10px 25px rgba(0, 0, 0, 0.45)',
  '@media': {
    '(max-width: 540px)': {
      fontSize: '0.62rem',
      padding: '0.3rem 0.56rem',
    },
  },
});

export const nodeDot = style({
  width: '5px',
  height: '5px',
  borderRadius: '50%',
  flexShrink: 0,
});

export const nodeTopLeft = style({
  top: '6%',
  left: '-6%',
  animation: `${floatNodeA} 5.4s ease-in-out infinite`,
  '@media': {
    '(max-width: 540px)': {
      top: '2%',
      left: '0%',
    },
  },
});

export const nodeMidRight = style({
  top: '44%',
  right: '-10%',
  animation: `${floatNodeB} 6.2s ease-in-out infinite`,
  '@media': {
    '(max-width: 540px)': {
      top: '38%',
      right: '-2%',
    },
  },
});

export const nodeBottomLeft = style({
  bottom: '8%',
  left: '-2%',
  animation: `${floatNodeA} 5.8s ease-in-out infinite reverse`,
  '@media': {
    '(max-width: 540px)': {
      bottom: '10%',
      left: '0%',
    },
  },
});

export const telemetryBar = style({
  position: 'absolute',
  bottom: '-1.85rem',
  left: '50%',
  transform: 'translateX(-50%) translateZ(40px)',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.5rem',
  fontFamily: vars.font.code,
  fontSize: '0.68rem',
  letterSpacing: '0.12em',
  color: vars.colors.slateGray,
  whiteSpace: 'nowrap',
  pointerEvents: 'none',
});

export const telemetryDot = style({
  width: '5px',
  height: '5px',
  borderRadius: '50%',
});

export const telemetryDivider = style({
  opacity: 0.4,
});

export const scrollCue = style({
  position: 'absolute',
  bottom: '1.25rem',
  left: '50%',
  transform: 'translateX(-50%)',
  zIndex: 3,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '0.45rem',
  color: 'rgba(148, 163, 184, 0.72)',
  fontFamily: vars.font.code,
  fontSize: '0.66rem',
  letterSpacing: '0.2em',
  textTransform: 'uppercase',
  textDecoration: 'none',
  '@media': {
    '(max-width: 960px)': {
      display: 'none',
    },
  },
});

export const scrollTrack = style({
  position: 'relative',
  width: '1px',
  height: '28px',
  background: 'rgba(148, 163, 184, 0.2)',
  overflow: 'hidden',
});

export const scrollBeam = style({
  position: 'absolute',
  top: 0,
  left: 0,
  width: '100%',
  height: '12px',
  background: `linear-gradient(to bottom, transparent, ${vars.colors.cyberTurquoise})`,
  animation: `${scrollLine} 2.1s cubic-bezier(0.45, 0, 0.55, 1) infinite`,
});
