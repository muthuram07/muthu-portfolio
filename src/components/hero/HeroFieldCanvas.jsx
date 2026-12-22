import { useEffect, useRef } from 'react';

const MODE_CONFIG = {
  systems: {
    primary: [99, 102, 241],    // Electric Indigo (#6366f1)
    secondary: [34, 211, 238],  // Cyber Turquoise (#22d3ee)
    speed: 0.00055,
    amplitude: 34,
    frequency: 0.0042,
  },
  interfaces: {
    primary: [34, 211, 238],    // Cyber Turquoise
    secondary: [129, 140, 248], // Soft Indigo
    speed: 0.00075,
    amplitude: 42,
    frequency: 0.0052,
  },
  perspective: {
    primary: [56, 189, 248],    // Sky Cyan
    secondary: [167, 139, 250], // Violet Accent
    speed: 0.00045,
    amplitude: 28,
    frequency: 0.0036,
  },
};

export default function HeroFieldCanvas({ activeMode = 'systems', containerRef }) {
  const canvasRef = useRef(null);
  const modeRef = useRef(activeMode);

  useEffect(() => {
    modeRef.current = activeMode;
  }, [activeMode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef?.current || canvas?.parentElement;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = reducedMotionQuery.matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let isVisible = true;
    let startTime = performance.now();

    // Pointer state in canvas coordinates (smoothly damped)
    const pointer = {
      targetX: 0.65,
      targetY: 0.48,
      x: 0.65,
      y: 0.48,
      active: false,
      strength: 0,
    };

    // Click/tap shockwave pulses
    const pulses = [];

    // Smoothly interpolated visual parameters
    const currentParams = {
      r1: 99,
      g1: 102,
      b1: 241,
      r2: 34,
      g2: 211,
      b2: 238,
      amp: 34,
      freq: 0.0042,
      phase: 0,
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && !rafId && !prefersReducedMotion) {
          startTime = performance.now();
          rafId = window.requestAnimationFrame(render);
        }
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    const handlePointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointer.targetX = (e.clientX - rect.left) / rect.width;
      pointer.targetY = (e.clientY - rect.top) / rect.height;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
      pointer.targetX = 0.68;
      pointer.targetY = 0.48;
    };

    const handlePointerDown = (e) => {
      if (prefersReducedMotion) return;
      const rect = container.getBoundingClientRect();
      pulses.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        radius: 8,
        alpha: 0.55,
      });
      if (pulses.length > 4) pulses.shift();
    };

    const handleMotionChange = (e) => {
      prefersReducedMotion = e.matches;
      if (prefersReducedMotion && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
        drawFrame(performance.now(), 16);
      } else if (!prefersReducedMotion && isVisible && !rafId) {
        startTime = performance.now();
        rafId = window.requestAnimationFrame(render);
      }
    };

    container.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    container.addEventListener('pointerdown', handlePointerDown, { passive: true });
    reducedMotionQuery.addEventListener('change', handleMotionChange);

    let lastTime = startTime;

    function drawFrame(now, dt) {
      const cfg = MODE_CONFIG[modeRef.current] || MODE_CONFIG.systems;
      const lerp = Math.min(1, dt * 0.0045);

      currentParams.r1 += (cfg.primary[0] - currentParams.r1) * lerp;
      currentParams.g1 += (cfg.primary[1] - currentParams.g1) * lerp;
      currentParams.b1 += (cfg.primary[2] - currentParams.b1) * lerp;
      currentParams.r2 += (cfg.secondary[0] - currentParams.r2) * lerp;
      currentParams.g2 += (cfg.secondary[1] - currentParams.g2) * lerp;
      currentParams.b2 += (cfg.secondary[2] - currentParams.b2) * lerp;
      currentParams.amp += (cfg.amplitude - currentParams.amp) * lerp;
      currentParams.freq += (cfg.frequency - currentParams.freq) * lerp;

      if (!prefersReducedMotion) {
        currentParams.phase += dt * cfg.speed;
      }

      const pointerLerp = Math.min(1, dt * 0.007);
      pointer.x += (pointer.targetX - pointer.x) * pointerLerp;
      pointer.y += (pointer.targetY - pointer.y) * pointerLerp;
      pointer.strength += ((pointer.active ? 1 : 0.25) - pointer.strength) * pointerLerp;

      const px = pointer.x * width;
      const py = pointer.y * height;

      ctx.clearRect(0, 0, width, height);

      const c1 = `${Math.round(currentParams.r1)}, ${Math.round(currentParams.g1)}, ${Math.round(currentParams.b1)}`;
      const c2 = `${Math.round(currentParams.r2)}, ${Math.round(currentParams.g2)}, ${Math.round(currentParams.b2)}`;

      // 1. Soft optical lens illumination centered smoothly near pointer / focal stage
      const glowRadius = Math.max(width, height) * 0.45;
      const glow = ctx.createRadialGradient(px, py, 0, px, py, glowRadius);
      glow.addColorStop(0, `rgba(${c2}, ${0.09 * pointer.strength})`);
      glow.addColorStop(0.45, `rgba(${c1}, ${0.055 * pointer.strength})`);
      glow.addColorStop(1, 'rgba(5, 5, 5, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // 2. Subtle architectural coordinate dot-matrix in deep space
      const spacing = width < 640 ? 46 : 56;
      const influenceRadius = width < 640 ? 120 : 190;
      const startX = (width % spacing) * 0.5;
      const startY = (height % spacing) * 0.5;

      for (let gx = startX; gx < width; gx += spacing) {
        for (let gy = startY; gy < height; gy += spacing) {
          const dx = gx - px;
          const dy = gy - py;
          const dist = Math.hypot(dx, dy);

          // Edge fade so dots dissolve naturally at viewport margins
          const edgeX = Math.min(gx / 90, (width - gx) / 90, 1);
          const edgeY = Math.min(gy / 90, (height - gy) / 140, 1);
          const edgeAlpha = Math.max(0, Math.min(edgeX, edgeY));

          if (edgeAlpha <= 0.02) continue;

          let offsetX = 0;
          let offsetY = 0;
          let highlight = 0;

          if (dist < influenceRadius && dist > 0.001) {
            const factor = 1 - dist / influenceRadius;
            const push = factor * factor * 10 * pointer.strength;
            offsetX = (dx / dist) * push;
            offsetY = (dy / dist) * push;
            highlight = factor;
          }

          const dotAlpha = (0.09 + highlight * 0.34) * edgeAlpha;
          ctx.fillStyle =
            highlight > 0.25
              ? `rgba(${c2}, ${dotAlpha.toFixed(3)})`
              : `rgba(148, 163, 184, ${dotAlpha.toFixed(3)})`;

          const radius = 0.85 + highlight * 1.1;
          ctx.beginPath();
          ctx.arc(gx + offsetX, gy + offsetY, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 3. Harmonic interference wave ribbons sweeping across the horizon
      const ribbonCount = width < 640 ? 7 : 11;
      const baseHorizonY = height * (width < 640 ? 0.72 : 0.58);
      const stepX = width < 640 ? 16 : 12;

      for (let i = 0; i < ribbonCount; i++) {
        const ratio = i / (ribbonCount - 1);
        const yOffset = (ratio - 0.5) * (height * 0.32);
        const phaseShift = i * 0.42 + currentParams.phase;
        const alpha = 0.045 + Math.sin(ratio * Math.PI) * 0.14;

        ctx.beginPath();
        for (let x = 0; x <= width + stepX; x += stepX) {
          const wave1 = Math.sin(x * currentParams.freq + phaseShift) * currentParams.amp;
          const wave2 =
            Math.cos(x * currentParams.freq * 0.55 - phaseShift * 0.75) *
            (currentParams.amp * 0.52);

          // Cursor magnetic deflection on the ribbon
          const dx = x - px;
          const rawY = baseHorizonY + yOffset + wave1 + wave2;
          const dy = rawY - py;
          const dist = Math.hypot(dx, dy);
          let bend = 0;
          if (dist < 240) {
            const f = 1 - dist / 240;
            bend = Math.sin(f * Math.PI) * 26 * (dy >= 0 ? 1 : -1) * pointer.strength;
          }

          const y = rawY + bend;
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        const grad = ctx.createLinearGradient(0, 0, width, 0);
        grad.addColorStop(0, `rgba(${c1}, 0)`);
        grad.addColorStop(0.28, `rgba(${c1}, ${(alpha * 0.85).toFixed(3)})`);
        grad.addColorStop(0.65, `rgba(${c2}, ${(alpha * 1.15).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${c2}, 0)`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = i === Math.floor(ribbonCount / 2) ? 1.4 : 0.9;
        ctx.stroke();
      }

      // 4. Expanding click/tap optical shockwave pulses
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.radius += dt * 0.28;
        p.alpha *= Math.pow(0.992, dt);

        if (p.alpha < 0.015) {
          pulses.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${c2}, ${p.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      // Ensure now is referenced cleanly
      void now;
    }

    function render(now) {
      if (!isVisible || prefersReducedMotion) {
        rafId = 0;
        return;
      }
      const dt = Math.min(48, Math.max(4, now - lastTime));
      lastTime = now;
      drawFrame(now, dt);
      rafId = window.requestAnimationFrame(render);
    }

    if (prefersReducedMotion) {
      drawFrame(performance.now(), 16);
    } else {
      rafId = window.requestAnimationFrame(render);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      container.removeEventListener('pointerdown', handlePointerDown);
      reducedMotionQuery.removeEventListener('change', handleMotionChange);
    };
  }, [containerRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
}
