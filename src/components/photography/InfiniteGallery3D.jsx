import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const DEFAULT_FADE_SETTINGS = {
  fadeIn: { start: 0.04, end: 0.22 },
  fadeOut: { start: 0.80, end: 0.92 },
};

const DEFAULT_BLUR_SETTINGS = {
  blurIn: { start: 0.0, end: 0.16 },
  blurOut: { start: 0.82, end: 0.94 },
  maxBlur: 3.4,
};

function createPlaceholderTexture() {
  const data = new Uint8Array([10, 15, 28, 255, 16, 23, 42, 255, 10, 15, 28, 255, 16, 23, 42, 255]);
  const tex = new THREE.DataTexture(data, 2, 2, THREE.RGBAFormat);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createClothShaderConfig(placeholderTexture) {
  return {
    transparent: true,
    depthWrite: false,
    uniforms: {
      map: { value: placeholderTexture },
      opacity: { value: 0.0 },
      textureReady: { value: 0.0 },
      blurAmount: { value: 0.0 },
      scrollForce: { value: 0.0 },
      time: { value: 0.0 },
      hoverMix: { value: 0.0 },
    },
    vertexShader: `
      uniform float scrollForce;
      uniform float time;
      uniform float hoverMix;
      varying vec2 vUv;

      void main() {
        vUv = uv;
        vec3 pos = position;

        // Smooth optical curvature driven by scroll momentum
        float clampedForce = clamp(scrollForce, -4.5, 4.5);
        float curveIntensity = clampedForce * 0.18;
        float distanceFromCenter = length(pos.xy);
        float curve = distanceFromCenter * distanceFromCenter * curveIntensity;

        // Subtle cloth ripples during fast scroll
        float ripple1 = sin(pos.x * 2.2 + clampedForce * 2.6) * 0.014;
        float ripple2 = sin(pos.y * 2.6 + clampedForce * 1.8) * 0.011;
        float clothEffect = (ripple1 + ripple2) * abs(curveIntensity) * 1.8;

        // Gentle organic wave on pointer hover
        float wavePhase = pos.x * 3.2 + time * 5.2;
        float dampening = smoothstep(-0.5, 0.5, pos.x);
        float primaryWave = sin(wavePhase) * 0.065 * dampening;
        float secondaryWave = sin(pos.x * 5.0 + time * 8.0) * 0.02 * dampening;
        float flagWave = (primaryWave + secondaryWave) * hoverMix;

        // Subtle forward lift when hovered
        pos.z += hoverMix * 0.18;
        pos.z -= (curve + clothEffect + flagWave);

        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,
    fragmentShader: `
      uniform sampler2D map;
      uniform float opacity;
      uniform float textureReady;
      uniform float blurAmount;
      uniform float scrollForce;
      uniform float hoverMix;
      varying vec2 vUv;

      void main() {
        vec4 color = texture2D(map, vUv);

        // Depth-of-field optical blur along Z-tunnel
        if (blurAmount > 0.05) {
          vec2 texelSize = 1.0 / max(vec2(textureSize(map, 0)), vec2(1.0));
          vec4 blurred = vec4(0.0);
          float total = 0.0;

          for (float x = -1.5; x <= 1.5; x += 1.0) {
            for (float y = -1.5; y <= 1.5; y += 1.0) {
              vec2 offset = vec2(x, y) * texelSize * blurAmount * 1.4;
              float weight = 1.0 / (1.0 + length(vec2(x, y)));
              blurred += texture2D(map, clamp(vUv + offset, 0.002, 0.998)) * weight;
              total += weight;
            }
          }
          color = blurred / total;
        }

        // Subtle obsidian edge vignette & cyan/indigo rim accent on hover
        vec2 edgeDist = min(vUv, 1.0 - vUv);
        float minEdge = min(edgeDist.x, edgeDist.y);
        float borderLine = 1.0 - smoothstep(0.0, 0.012, minEdge);
        vec3 rimColor = mix(vec3(0.388, 0.400, 0.945), vec3(0.133, 0.827, 0.933), hoverMix);
        color.rgb = mix(color.rgb, rimColor, borderLine * (0.14 + hoverMix * 0.48));

        // Subtle specular sheen during high-velocity scroll
        float curveHighlight = min(abs(scrollForce), 4.0) * 0.008;
        color.rgb += vec3(curveHighlight * 0.5, curveHighlight * 0.7, curveHighlight);

        float finalAlpha = color.a * opacity * mix(0.28, 1.0, textureReady);
        if (finalAlpha < 0.008) discard;

        gl_FragColor = vec4(color.rgb, finalAlpha);
      }
    `,
  };
}

function computeAspectScale(imageWidth, imageHeight) {
  if (!imageWidth || !imageHeight) return [2.35, 1.75, 1];
  const aspect = imageWidth / imageHeight;
  const maxDimension = 2.65;
  if (aspect >= 1) {
    const w = Math.min(maxDimension, 2.0 * Math.min(aspect, 1.55));
    return [w, w / aspect, 1];
  }
  const h = Math.min(maxDimension, 2.0 / Math.max(aspect, 0.65));
  return [h * aspect, h, 1];
}

function GallerySlot({
  slotIdx,
  geometry,
  placeholderTexture,
  onRegisterMesh,
  onRegisterMaterial,
  onPointerEnter,
  onPointerLeave,
  onClick,
}) {
  const shaderArgs = useMemo(
    () => createClothShaderConfig(placeholderTexture),
    [placeholderTexture]
  );

  return (
    <mesh
      ref={(el) => onRegisterMesh(slotIdx, el)}
      geometry={geometry}
      onPointerEnter={() => onPointerEnter(slotIdx)}
      onPointerLeave={() => onPointerLeave(slotIdx)}
      onClick={(e) => onClick(e, slotIdx)}
    >
      <shaderMaterial
        ref={(el) => onRegisterMaterial(slotIdx, el)}
        args={[shaderArgs]}
      />
    </mesh>
  );
}

function GalleryScene({
  images,
  speed,
  zSpacing,
  visibleCount,
  fadeSettings,
  blurSettings,
  autoPlay,
  isPaused,
  reducedMotion,
  velocityRef,
  lastInteractionRef,
  pointerParallaxRef,
  dragDistanceRef,
  onSelectImage,
  onActiveFrameChange,
  onScrollActivityChange,
}) {
  const slotCount = Math.max(1, visibleCount);
  const totalImages = images.length;
  const depthRange = Math.max(28, slotCount * zSpacing);

  const placeholderTexture = useMemo(() => createPlaceholderTexture(), []);
  const sharedGeometry = useMemo(() => new THREE.PlaneGeometry(1, 1, 28, 28), []);
  const slotIndices = useMemo(
    () => Array.from({ length: slotCount }, (_, i) => i),
    [slotCount]
  );

  const sceneGroupRef = useRef(null);
  const meshRefs = useRef([]);
  const materialRefs = useRef([]);
  const planesStateRef = useRef([]);
  const texturesMapRef = useRef(new Map());
  const hoverStateRef = useRef(new Array(slotCount).fill(0));
  const hoverValuesRef = useRef(new Array(slotCount).fill(0));
  const textureReadyValuesRef = useRef(new Array(slotCount).fill(0));
  const lastFocalIndexRef = useRef(-1);
  const lastScrollingFlagRef = useRef(false);

  // Golden-angle spatial distribution (preserved from original 3D tunnel concept)
  const spatialPositions = useMemo(() => {
    const positions = [];
    const maxHorizontalOffset = 7.4;
    const maxVerticalOffset = 5.4;

    for (let i = 0; i < slotCount; i++) {
      const horizontalAngle = (i * 2.618) % (Math.PI * 2);
      const verticalAngle = (i * 1.618 + Math.PI / 3) % (Math.PI * 2);

      const horizontalRadius = ((i % 3) + 0.55) * 0.92;
      const verticalRadius = (((i + 1) % 4) + 0.45) * 0.68;

      const x = (Math.sin(horizontalAngle) * horizontalRadius * maxHorizontalOffset) / 3;
      const y = (Math.cos(verticalAngle) * verticalRadius * maxVerticalOffset) / 4;

      positions.push({ x, y });
    }
    return positions;
  }, [slotCount]);

  // Initialize / reset plane positions cleanly inside useEffect
  useEffect(() => {
    planesStateRef.current = Array.from({ length: slotCount }, (_, i) => ({
      z: (depthRange / slotCount) * i,
      imageIndex: totalImages > 0 ? i % totalImages : 0,
      x: spatialPositions[i]?.x ?? 0,
      y: spatialPositions[i]?.y ?? 0,
    }));
    hoverStateRef.current = new Array(slotCount).fill(0);
    hoverValuesRef.current = new Array(slotCount).fill(0);
    textureReadyValuesRef.current = new Array(slotCount).fill(0);
    lastFocalIndexRef.current = -1;
  }, [slotCount, depthRange, totalImages, spatialPositions]);

  // Dispose shared geometry and placeholder on cleanup
  useEffect(() => {
    return () => {
      sharedGeometry.dispose();
      placeholderTexture.dispose();
    };
  }, [sharedGeometry, placeholderTexture]);

  // Progressive TextureLoader with proper sRGB colorSpace and per-image resilience
  useEffect(() => {
    let active = true;
    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin('anonymous');

    const map = texturesMapRef.current;

    images.forEach((img) => {
      if (map.has(img.src)) return;
      loader.load(
        img.src,
        (texture) => {
          if (!active) {
            texture.dispose();
            return;
          }
          texture.colorSpace = THREE.SRGBColorSpace;
          texture.minFilter = THREE.LinearMipmapLinearFilter;
          texture.magFilter = THREE.LinearFilter;
          texture.generateMipmaps = true;
          texture.needsUpdate = true;
          map.set(img.src, texture);
        },
        undefined,
        () => {
          // Keep placeholder cleanly if individual image fails to load
        }
      );
    });

    return () => {
      active = false;
    };
  }, [images]);

  // Dispose all loaded textures when unmounting the entire scene
  useEffect(() => {
    const map = texturesMapRef.current;
    return () => {
      map.forEach((tex) => tex.dispose());
      map.clear();
    };
  }, []);

  useFrame((state, rawDelta) => {
    if (totalImages === 0) return;

    const delta = Math.min(rawDelta, 0.05);
    const time = state.clock.getElapsedTime();

    // Auto-play gentle drift after 3 seconds of inactivity
    const idleTime = Date.now() - lastInteractionRef.current;
    if (autoPlay && !isPaused && !reducedMotion && idleTime > 3000) {
      velocityRef.current += 0.28 * speed * delta;
    }

    // Frame-rate independent exponential damping
    const dampingFactor = Math.exp(-3.2 * delta);
    velocityRef.current *= dampingFactor;
    if (Math.abs(velocityRef.current) < 0.0008 && (!autoPlay || isPaused)) {
      velocityRef.current = 0;
    }
    velocityRef.current = Math.max(-16, Math.min(16, velocityRef.current));

    // Smooth scene parallax subtly reacting to pointer
    const parallax = pointerParallaxRef.current;
    const parallaxLerp = 1 - Math.exp(-5.0 * delta);
    parallax.x += (parallax.targetX - parallax.x) * parallaxLerp;
    parallax.y += (parallax.targetY - parallax.y) * parallaxLerp;
    if (sceneGroupRef.current) {
      sceneGroupRef.current.position.x = -parallax.x * 0.36;
      sceneGroupRef.current.position.y = -parallax.y * 0.24;
      sceneGroupRef.current.rotation.y = parallax.x * 0.025;
      sceneGroupRef.current.rotation.x = -parallax.y * 0.018;
    }

    const isScrollingNow = Math.abs(velocityRef.current) > 0.22;
    if (isScrollingNow !== lastScrollingFlagRef.current) {
      lastScrollingFlagRef.current = isScrollingNow;
      onScrollActivityChange?.(isScrollingNow);
    }

    const imageAdvance = slotCount % totalImages || totalImages;
    const totalRange = depthRange;

    let bestFocalIndex = -1;
    let bestFocalScore = -Infinity;

    for (let i = 0; i < slotCount; i++) {
      const plane = planesStateRef.current[i];
      const mesh = meshRefs.current[i];
      const material = materialRefs.current[i];
      if (!plane || !mesh || !material) continue;

      let newZ = plane.z + velocityRef.current * delta * 8.8;
      let wrapsForward = 0;
      let wrapsBackward = 0;

      if (newZ >= totalRange) {
        wrapsForward = Math.floor(newZ / totalRange);
        newZ -= totalRange * wrapsForward;
      } else if (newZ < 0) {
        wrapsBackward = Math.ceil(-newZ / totalRange);
        newZ += totalRange * wrapsBackward;
      }

      if (wrapsForward > 0) {
        plane.imageIndex = (plane.imageIndex + wrapsForward * imageAdvance) % totalImages;
      }
      if (wrapsBackward > 0) {
        const step = plane.imageIndex - wrapsBackward * imageAdvance;
        plane.imageIndex = ((step % totalImages) + totalImages) % totalImages;
      }

      plane.z = ((newZ % totalRange) + totalRange) % totalRange;

      // Map normalized [0..1] along visible tunnel [-totalRange + 2.4 .. +2.4]
      // so planes emerge cleanly from far horizon and fade out right before the lens
      const normalizedPosition = plane.z / totalRange;
      const worldZ = normalizedPosition * totalRange - totalRange + 2.4;

      // Subtle floating drift on X/Y when hovering or gently breathing
      const breatheX = Math.sin(time * 0.4 + i * 1.1) * 0.04;
      const breatheY = Math.cos(time * 0.35 + i * 0.9) * 0.035;
      mesh.position.set(plane.x + breatheX, plane.y + breatheY, worldZ);

      // Assign texture & aspect ratio directly in useFrame without React re-render
      const currentImg = images[plane.imageIndex];
      const loadedTexture = currentImg ? texturesMapRef.current.get(currentImg.src) : null;

      if (loadedTexture) {
        if (material.uniforms.map.value !== loadedTexture) {
          material.uniforms.map.value = loadedTexture;
        }
        textureReadyValuesRef.current[i] +=
          (1 - textureReadyValuesRef.current[i]) * (1 - Math.exp(-8 * delta));
      } else {
        if (material.uniforms.map.value !== placeholderTexture) {
          material.uniforms.map.value = placeholderTexture;
        }
        textureReadyValuesRef.current[i] = 0;
      }

      const imgDims = loadedTexture?.image;
      const [sx, sy, sz] = computeAspectScale(
        imgDims?.width || currentImg?.width,
        imgDims?.height || currentImg?.height
      );
      const hoverScaleBoost = 1 + hoverValuesRef.current[i] * 0.045;
      mesh.scale.set(sx * hoverScaleBoost, sy * hoverScaleBoost, sz);

      // Opacity envelope
      let opacity = 1;
      if (normalizedPosition < fadeSettings.fadeIn.start) {
        opacity = 0;
      } else if (normalizedPosition <= fadeSettings.fadeIn.end) {
        opacity =
          (normalizedPosition - fadeSettings.fadeIn.start) /
          (fadeSettings.fadeIn.end - fadeSettings.fadeIn.start);
      } else if (normalizedPosition >= fadeSettings.fadeOut.start && normalizedPosition <= fadeSettings.fadeOut.end) {
        opacity =
          1 -
          (normalizedPosition - fadeSettings.fadeOut.start) /
            (fadeSettings.fadeOut.end - fadeSettings.fadeOut.start);
      } else if (normalizedPosition > fadeSettings.fadeOut.end) {
        opacity = 0;
      }
      opacity = Math.max(0, Math.min(1, opacity));

      // Depth blur envelope
      let blur = 0;
      if (normalizedPosition < blurSettings.blurIn.start) {
        blur = blurSettings.maxBlur;
      } else if (normalizedPosition <= blurSettings.blurIn.end) {
        const progress =
          (normalizedPosition - blurSettings.blurIn.start) /
          (blurSettings.blurIn.end - blurSettings.blurIn.start);
        blur = blurSettings.maxBlur * (1 - progress);
      } else if (normalizedPosition >= blurSettings.blurOut.start && normalizedPosition <= blurSettings.blurOut.end) {
        const progress =
          (normalizedPosition - blurSettings.blurOut.start) /
          (blurSettings.blurOut.end - blurSettings.blurOut.start);
        blur = blurSettings.maxBlur * progress;
      } else if (normalizedPosition > blurSettings.blurOut.end) {
        blur = blurSettings.maxBlur;
      }
      blur = Math.max(0, Math.min(blurSettings.maxBlur, blur));

      // Smooth hover transition
      const targetHover = hoverStateRef.current[i] ? 1 : 0;
      hoverValuesRef.current[i] +=
        (targetHover - hoverValuesRef.current[i]) * (1 - Math.exp(-10 * delta));

      material.uniforms.time.value = time;
      material.uniforms.scrollForce.value = velocityRef.current;
      material.uniforms.opacity.value = opacity;
      material.uniforms.blurAmount.value = blur;
      material.uniforms.hoverMix.value = hoverValuesRef.current[i];
      material.uniforms.textureReady.value = textureReadyValuesRef.current[i];

      // Determine focal foreground image for HUD telemetry
      if (opacity > 0.55 && normalizedPosition < 0.84) {
        const score = normalizedPosition + hoverValuesRef.current[i] * 0.25;
        if (score > bestFocalScore) {
          bestFocalScore = score;
          bestFocalIndex = plane.imageIndex;
        }
      }
    }

    if (bestFocalIndex !== -1 && bestFocalIndex !== lastFocalIndexRef.current) {
      lastFocalIndexRef.current = bestFocalIndex;
      onActiveFrameChange?.(bestFocalIndex);
    }
  });

  const handlePlanePointerEnter = useCallback((slotIdx) => {
    hoverStateRef.current[slotIdx] = 1;
    document.body.style.cursor = 'pointer';
  }, []);

  const handlePlanePointerLeave = useCallback((slotIdx) => {
    hoverStateRef.current[slotIdx] = 0;
    document.body.style.cursor = '';
  }, []);

  const handlePlaneClick = useCallback(
    (event, slotIdx) => {
      event.stopPropagation();
      if (dragDistanceRef.current > 8) return;
      const plane = planesStateRef.current[slotIdx];
      if (!plane || totalImages === 0) return;
      onSelectImage?.(plane.imageIndex);
    },
    [dragDistanceRef, onSelectImage, totalImages]
  );

  useEffect(() => {
    return () => {
      document.body.style.cursor = '';
    };
  }, []);

  const handleRegisterMesh = useCallback((slotIdx, el) => {
    meshRefs.current[slotIdx] = el;
  }, []);

  const handleRegisterMaterial = useCallback((slotIdx, el) => {
    materialRefs.current[slotIdx] = el;
  }, []);

  if (totalImages === 0) return null;

  return (
    <group ref={sceneGroupRef}>
      {slotIndices.map((idx) => (
        <GallerySlot
          key={idx}
          slotIdx={idx}
          geometry={sharedGeometry}
          placeholderTexture={placeholderTexture}
          onRegisterMesh={handleRegisterMesh}
          onRegisterMaterial={handleRegisterMaterial}
          onPointerEnter={handlePlanePointerEnter}
          onPointerLeave={handlePlanePointerLeave}
          onClick={handlePlaneClick}
        />
      ))}
    </group>
  );
}

const InfiniteGallery3D = forwardRef(function InfiniteGallery3D(
  {
    images = [],
    speed = 1.15,
    zSpacing = 3.2,
    visibleCount = 12,
    fadeSettings = DEFAULT_FADE_SETTINGS,
    blurSettings = DEFAULT_BLUR_SETTINGS,
    autoPlay = true,
    isPaused = false,
    reducedMotion = false,
    onSelectImage,
    onActiveFrameChange,
    onScrollActivityChange,
    onWebGLFallback,
    className,
    style,
  },
  ref
) {
  const containerRef = useRef(null);
  const velocityRef = useRef(0);
  const lastInteractionRef = useRef(0);
  const pointerParallaxRef = useRef({ targetX: 0, targetY: 0, x: 0, y: 0 });
  const dragDistanceRef = useRef(0);

  const [webglSupported] = useState(() => {
    if (typeof document === 'undefined') return true;
    try {
      const testCanvas = document.createElement('canvas');
      return Boolean(
        testCanvas.getContext('webgl2') ||
          testCanvas.getContext('webgl') ||
          testCanvas.getContext('experimental-webgl')
      );
    } catch {
      return false;
    }
  });

  useEffect(() => {
    lastInteractionRef.current = Date.now();
  }, []);

  useEffect(() => {
    if (!webglSupported) {
      onWebGLFallback?.();
    }
  }, [webglSupported, onWebGLFallback]);

  const impulse = useCallback(
    (deltaVelocity) => {
      velocityRef.current = Math.max(-16, Math.min(16, velocityRef.current + deltaVelocity * speed));
      lastInteractionRef.current = Date.now();
    },
    [speed]
  );

  useImperativeHandle(
    ref,
    () => ({
      stepForward: () => impulse(2.4),
      stepBackward: () => impulse(-2.4),
      nudge: (amount) => impulse(amount),
    }),
    [impulse]
  );

  // Scoped Wheel, Touch, Pointer-Drag, and Keyboard Navigation
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let pointerDragging = false;
    let lastPointerY = 0;
    let lastPointerX = 0;
    let touchActive = false;
    let lastTouchY = 0;
    let lastTouchX = 0;

    const handleWheel = (event) => {
      if (isPaused) return;
      event.preventDefault();

      // Normalize wheel delta across pixel/line/page modes for consistent trackpad + mouse wheel feel
      let deltaY = event.deltaY;
      if (event.deltaMode === 1) deltaY *= 28;
      else if (event.deltaMode === 2) deltaY *= 400;

      // Also gently support horizontal trackpad gestures
      const dominantDelta = Math.abs(deltaY) >= Math.abs(event.deltaX) ? deltaY : event.deltaX;
      impulse(dominantDelta * 0.011);
    };

    const handlePointerDown = (event) => {
      if (event.pointerType === 'touch') return;
      pointerDragging = true;
      dragDistanceRef.current = 0;
      lastPointerY = event.clientY;
      lastPointerX = event.clientX;
    };

    const handlePointerMove = (event) => {
      const rect = container.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        pointerParallaxRef.current.targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
        pointerParallaxRef.current.targetY = -((event.clientY - rect.top) / rect.height - 0.5) * 2;
      }

      if (!pointerDragging || isPaused) return;
      const dy = lastPointerY - event.clientY;
      const dx = lastPointerX - event.clientX;
      dragDistanceRef.current += Math.hypot(dx, dy);
      lastPointerY = event.clientY;
      lastPointerX = event.clientX;
      impulse((dy + dx * 0.45) * 0.032);
    };

    const handlePointerUp = () => {
      pointerDragging = false;
    };

    const handlePointerLeave = () => {
      pointerDragging = false;
      pointerParallaxRef.current.targetX = 0;
      pointerParallaxRef.current.targetY = 0;
    };

    const handleTouchStart = (event) => {
      if (event.touches.length !== 1) return;
      touchActive = true;
      dragDistanceRef.current = 0;
      lastTouchY = event.touches[0].clientY;
      lastTouchX = event.touches[0].clientX;
    };

    const handleTouchMove = (event) => {
      if (!touchActive || isPaused || event.touches.length !== 1) return;
      const touch = event.touches[0];
      const dy = lastTouchY - touch.clientY;
      const dx = lastTouchX - touch.clientX;
      dragDistanceRef.current += Math.hypot(dx, dy);
      lastTouchY = touch.clientY;
      lastTouchX = touch.clientX;
      if (Math.abs(dy) > 2 || Math.abs(dx) > 2) {
        event.preventDefault();
      }
      impulse((dy + dx * 0.4) * 0.038);
    };

    const handleTouchEnd = () => {
      touchActive = false;
    };

    const handleKeyDown = (event) => {
      if (isPaused) return;
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
        event.preventDefault();
        impulse(-1.9);
      } else if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
        event.preventDefault();
        impulse(1.9);
      }
    };

    container.addEventListener('wheel', handleWheel, { passive: false });
    container.addEventListener('pointerdown', handlePointerDown, { passive: true });
    container.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    container.addEventListener('touchstart', handleTouchStart, { passive: true });
    container.addEventListener('touchmove', handleTouchMove, { passive: false });
    container.addEventListener('touchend', handleTouchEnd, { passive: true });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      container.removeEventListener('wheel', handleWheel);
      container.removeEventListener('pointerdown', handlePointerDown);
      container.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      container.removeEventListener('pointerleave', handlePointerLeave);
      container.removeEventListener('touchstart', handleTouchStart);
      container.removeEventListener('touchmove', handleTouchMove);
      container.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [impulse, isPaused]);

  if (!webglSupported) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ touchAction: 'none', ...style }}
      aria-label="Interactive 3D Photography Tunnel"
    >
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 0], fov: 54, near: 0.1, far: 120 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <GalleryScene
          images={images}
          speed={speed}
          zSpacing={zSpacing}
          visibleCount={visibleCount}
          fadeSettings={fadeSettings}
          blurSettings={blurSettings}
          autoPlay={autoPlay}
          isPaused={isPaused}
          reducedMotion={reducedMotion}
          velocityRef={velocityRef}
          lastInteractionRef={lastInteractionRef}
          pointerParallaxRef={pointerParallaxRef}
          dragDistanceRef={dragDistanceRef}
          onSelectImage={onSelectImage}
          onActiveFrameChange={onActiveFrameChange}
          onScrollActivityChange={onScrollActivityChange}
        />
      </Canvas>
    </div>
  );
});

export default InfiniteGallery3D;
