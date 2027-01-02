import { useEffect, useRef } from "react";
import * as THREE from "three";

interface GoldenMorphCanvasProps {
  /** Ref holding normalized scroll progress 0..1 updated every frame without React re-renders */
  progressRef: React.MutableRefObject<number>;
  photoSrc: string;
}

const VERTEX_SHADER = /* glsl */ `
  attribute vec3 aEndPos;
  attribute vec3 aColor;
  attribute vec3 aRandom;
  attribute float aSize;
  attribute float aDelay;
  attribute float aRole; // 0 = frame/hardware, 1 = screen interior, 2 = ambient dust

  uniform float uTime;
  uniform float uMorph;     // 0 = Lucas photo, 1 = Computer
  uniform float uAppear;    // 0 = hidden (photo solid), 1 = particles visible
  uniform float uOsReveal;  // 0 = particles full, 1 = OS active (frame glow + dust)
  uniform float uPixelRatio;
  uniform vec2 uMouse;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    // Staggered per-particle morph timing
    float span = max(0.001, 1.0 - aDelay);
    float localT = clamp((uMorph - aDelay) / span, 0.0, 1.0);
    float eased = localT * localT * (3.0 - 2.0 * localT);

    // Mid-transition golden vortex arc
    float arc = sin(eased * 3.14159265);
    float angle = arc * (1.8 + aRandom.x * 2.4) * (aRandom.y > 0.5 ? 1.0 : -1.0);

    vec3 pos = mix(position, aEndPos, eased);

    // Rotate around Y/Z during the golden swirl
    float cosA = cos(angle);
    float sinA = sin(angle);
    vec2 swirledXZ = vec2(
      pos.x * cosA - pos.z * sinA,
      pos.x * sinA + pos.z * cosA
    );
    pos.x = mix(pos.x, swirledXZ.x, arc * 0.65);
    pos.z = mix(pos.z, swirledXZ.y, arc * 0.65);

    // Organic explosion outward at peak morph
    vec3 burst = vec3(
      (aRandom.x - 0.5) * 4.2,
      (aRandom.y - 0.5) * 3.2 + 0.35,
      (aRandom.z - 0.35) * 5.0
    );
    pos += burst * arc * (aRole > 1.5 ? 1.4 : 0.78);

    // Subtle living shimmer
    float shimmerSpeed = aRole > 1.5 ? 0.55 : 0.85;
    pos.x += sin(uTime * shimmerSpeed + aRandom.x * 12.0) * (0.04 + arc * 0.14);
    pos.y += cos(uTime * shimmerSpeed * 0.9 + aRandom.y * 12.0) * (0.04 + arc * 0.14);
    pos.z += sin(uTime * 0.6 + aRandom.z * 10.0) * (0.05 + arc * 0.2);

    // When OS activates, push inner screen particles gently outward to frame the monitor
    if (aRole > 0.5 && aRole < 1.5) {
      vec2 radialDir = normalize(pos.xy + vec2(0.0001));
      pos.xy += radialDir * uOsReveal * 2.4;
      pos.z -= uOsReveal * 1.8;
    }

    // Subtle pointer parallax
    pos.x += uMouse.x * (0.28 + aRole * 0.12);
    pos.y += uMouse.y * (0.22 + aRole * 0.08);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float depthScale = 16.5 / max(-mvPosition.z, 1.0);
    float peakBoost = 1.0 + arc * 0.62;
    gl_PointSize = clamp(aSize * depthScale * uPixelRatio * peakBoost, 1.4, 18.0);

    // Twinkle + phase alpha
    float twinkle = 0.78 + 0.22 * sin(uTime * 2.2 + aRandom.x * 24.0);
    float baseAlpha = uAppear * twinkle;

    // Fade inner screen particles when OS screen lights up, keep bezel/dust softly glowing
    if (aRole > 0.5 && aRole < 1.5) {
      baseAlpha *= (1.0 - smoothstep(0.0, 0.75, uOsReveal));
    } else if (aRole < 0.5) {
      baseAlpha *= mix(1.0, 0.22, uOsReveal);
    } else {
      baseAlpha *= mix(0.65, 0.42, uOsReveal);
    }

    // Ambient gold dust stays faintly visible even at hero top
    if (aRole > 1.5) {
      baseAlpha = max(baseAlpha, 0.34 * twinkle * (1.0 - uOsReveal * 0.4));
    }

    vColor = aColor * (1.0 + arc * 0.32);
    vAlpha = clamp(baseAlpha, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    if (vAlpha <= 0.005) discard;

    vec2 uv = gl_PointCoord - vec2(0.5);
    float dist = length(uv);
    if (dist > 0.5) discard;

    // Crisp luminous golden spark with soft halo
    float core = smoothstep(0.26, 0.0, dist);
    float halo = smoothstep(0.5, 0.06, dist) * 0.65;
    float alpha = (core * 0.9 + halo) * vAlpha;

    // Hot champagne-gold center
    vec3 finalColor = mix(vColor, vec3(1.0, 0.97, 0.85), core * 0.55);
    gl_FragColor = vec4(finalColor, alpha);
  }
`;

function createSeededRandom(seedInit = 7731) {
  let seed = seedInit;
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

/**
 * Generates target 3D coordinates forming a sleek widescreen computer
 * (monitor bezel, inner screen matrix, stand neck, weighted base, keyboard, and ambient gold dust).
 */
function generateComputerTargets(
  count: number,
  rand: () => number,
  isSmallScreen: boolean
) {
  const endPos = new Float32Array(count * 3);
  const roles = new Float32Array(count);

  const scale = isSmallScreen ? 0.72 : 1.0;
  const monW = 7.4 * scale;
  const monH = 4.55 * scale;
  const monY = 0.82 * scale;
  const bezel = 0.24 * scale;

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const p = i / count;

    let x = 0;
    let y = 0;
    let z = 0;
    let role = 0; // 0 = hardware, 1 = screen interior, 2 = ambient dust

    if (p < 0.34) {
      // 1. Monitor outer bezel & crisp glowing frame (dense edges)
      const edge = rand();
      const thickness = (rand() - 0.5) * bezel;
      const depth = (rand() - 0.5) * 0.36 * scale;
      if (edge < 0.26) {
        // Top bezel
        x = (rand() - 0.5) * monW;
        y = monY + monH * 0.5 + thickness * 0.55;
      } else if (edge < 0.54) {
        // Bottom chin (slightly thicker)
        x = (rand() - 0.5) * monW;
        y = monY - monH * 0.5 - Math.abs(thickness) * 0.9;
      } else if (edge < 0.77) {
        // Left bezel
        x = -monW * 0.5 + thickness * 0.55;
        y = monY + (rand() - 0.5) * monH;
      } else {
        // Right bezel
        x = monW * 0.5 + thickness * 0.55;
        y = monY + (rand() - 0.5) * monH;
      }
      z = depth;
      role = 0;
    } else if (p < 0.62) {
      // 2. Inner screen luminous matrix (OS boot grid + golden horizon)
      const u = rand() - 0.5;
      const v = rand() - 0.5;
      // Snap part of particles to subtle UI window / taskbar lines inside the screen
      const snapRoll = rand();
      if (snapRoll < 0.22) {
        // Bottom dock bar inside screen
        x = (rand() - 0.5) * (monW * 0.45);
        y = monY - monH * 0.38 + (rand() - 0.5) * 0.16 * scale;
        z = 0.08 * scale;
      } else if (snapRoll < 0.42) {
        // Top menu bar inside screen
        x = (rand() - 0.5) * (monW * 0.88);
        y = monY + monH * 0.41 + (rand() - 0.5) * 0.08 * scale;
        z = 0.08 * scale;
      } else {
        x = u * (monW - bezel * 2.2);
        y = monY + v * (monH - bezel * 2.2);
        z = (rand() - 0.5) * 0.12 * scale;
      }
      role = 1;
    } else if (p < 0.72) {
      // 3. Sculpted tapered monitor stand neck
      const t = rand(); // 0 = top behind monitor, 1 = bottom at base
      const neckW = THREE.MathUtils.lerp(0.68, 1.05, t) * scale;
      x = (rand() - 0.5) * neckW;
      y = THREE.MathUtils.lerp(monY - monH * 0.5, monY - monH * 0.5 - 1.38 * scale, t);
      z = -0.35 * scale + t * 0.28 * scale + (rand() - 0.5) * 0.12 * scale;
      role = 0;
    } else if (p < 0.80) {
      // 4. Weighted aluminum stand base
      const baseW = 2.95 * scale;
      const baseD = 1.05 * scale;
      x = (rand() - 0.5) * baseW;
      y = monY - monH * 0.5 - 1.44 * scale + (rand() - 0.5) * 0.1 * scale;
      z = (rand() - 0.35) * baseD;
      role = 0;
    } else if (p < 0.91) {
      // 5. Sleek minimalist keyboard in front of monitor
      const kbW = 4.65 * scale;
      const kbD = 1.25 * scale;
      const row = Math.floor(rand() * 4);
      const col = Math.floor(rand() * 14);
      x = ((col / 13) - 0.5) * kbW + (rand() - 0.5) * 0.18 * scale;
      const rowT = row / 3;
      y = monY - monH * 0.5 - 1.92 * scale - rowT * 0.22 * scale;
      z = 0.85 * scale + rowT * kbD + (rand() - 0.5) * 0.12 * scale;
      role = 0;
    } else {
      // 6. Ambient floating golden dust around the workstation
      const theta = rand() * Math.PI * 2;
      const radius = (4.2 + rand() * 3.8) * scale;
      x = Math.cos(theta) * radius;
      y = Math.sin(theta) * radius * 0.65 + 0.2;
      z = (rand() - 0.5) * 4.5;
      role = 2;
    }

    endPos[i3] = x;
    endPos[i3 + 1] = y;
    endPos[i3 + 2] = z;
    roles[i] = role;
  }

  return { endPos, roles };
}

export function GoldenMorphCanvas({
  progressRef,
  photoSrc,
}: GoldenMorphCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isSmallScreen = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const getPixelRatio = () => Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(getPixelRatio());
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 13.5);

    const count = isSmallScreen ? 2400 : 4600;
    const rand = createSeededRandom(9421);

    const startPos = new Float32Array(count * 3);
    const { endPos, roles } = generateComputerTargets(count, rand, isSmallScreen);
    const colors = new Float32Array(count * 3);
    const randoms = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const delays = new Float32Array(count);

    // Rich luxury gold palette
    const goldChampagne = new THREE.Color("#FEF3C7");
    const goldBright = new THREE.Color("#FDE68A");
    const goldPure = new THREE.Color("#FBBF24");
    const goldAmber = new THREE.Color("#F59E0B");
    const goldDeep = new THREE.Color("#D97706");

    // Default portrait-shaped start positions (overwritten with real photo luminance once loaded)
    const portraitW = isSmallScreen ? 2.4 : 2.95;
    const portraitH = isSmallScreen ? 3.2 : 3.95;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const role = roles[i];

      if (role > 1.5) {
        // Ambient dust starts softly scattered in background
        startPos[i3] = (rand() - 0.5) * 14;
        startPos[i3 + 1] = (rand() - 0.5) * 8.5;
        startPos[i3 + 2] = (rand() - 0.5) * 4.0 - 1.5;
      } else {
        // Rounded portrait silhouette in center between LUCAS and ARRUDA
        const u = rand() - 0.5;
        const v = rand() - 0.5;
        startPos[i3] = u * portraitW;
        startPos[i3 + 1] = v * portraitH;
        startPos[i3 + 2] = (rand() - 0.5) * 0.45;
      }

      const cRoll = rand();
      const col =
        cRoll > 0.85
          ? goldChampagne
          : cRoll > 0.62
            ? goldBright
            : cRoll > 0.32
              ? goldPure
              : cRoll > 0.12
                ? goldAmber
                : goldDeep;

      colors[i3] = col.r;
      colors[i3 + 1] = col.g;
      colors[i3 + 2] = col.b;

      randoms[i3] = rand();
      randoms[i3 + 1] = rand();
      randoms[i3 + 2] = rand();

      sizes[i] = role > 1.5 ? 1.4 + rand() * 1.4 : 1.75 + rand() * 1.9;
      // Outer pixels dissolve slightly earlier than center for organic peel effect
      const radialDist = Math.min(
        1,
        Math.hypot(startPos[i3] / (portraitW * 0.6), startPos[i3 + 1] / (portraitH * 0.6))
      );
      delays[i] = (1.0 - radialDist) * 0.18 + rand() * 0.12;
    }

    const geometry = new THREE.BufferGeometry();
    const startPosAttr = new THREE.BufferAttribute(startPos, 3);
    const colorAttr = new THREE.BufferAttribute(colors, 3);
    const sizeAttr = new THREE.BufferAttribute(sizes, 1);

    geometry.setAttribute("position", startPosAttr);
    geometry.setAttribute("aEndPos", new THREE.BufferAttribute(endPos, 3));
    geometry.setAttribute("aColor", colorAttr);
    geometry.setAttribute("aRandom", new THREE.BufferAttribute(randoms, 3));
    geometry.setAttribute("aSize", sizeAttr);
    geometry.setAttribute("aDelay", new THREE.BufferAttribute(delays, 1));
    geometry.setAttribute("aRole", new THREE.BufferAttribute(roles, 1));

    const uniforms = {
      uTime: { value: 0 },
      uMorph: { value: 0 },
      uAppear: { value: 0 },
      uOsReveal: { value: 0 },
      uPixelRatio: { value: getPixelRatio() },
      uMouse: { value: new THREE.Vector2(0, 0) },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // Sample Lucas's actual photo so particles emerge directly from his portrait features!
    let disposed = false;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (disposed) return;
      try {
        const sampleW = 96;
        const sampleH = 128;
        const offscreen = document.createElement("canvas");
        offscreen.width = sampleW;
        offscreen.height = sampleH;
        const ctx = offscreen.getContext("2d", { willReadFrequently: true });
        if (!ctx) return;

        // Crop matching object-cover object-[50%_28%] of the portrait card
        const srcAspect = img.width / img.height;
        const dstAspect = sampleW / sampleH;
        let sx = 0;
        let sy = 0;
        let sw = img.width;
        let sh = img.height;

        if (srcAspect > dstAspect) {
          sw = img.height * dstAspect;
          sx = (img.width - sw) * 0.5;
        } else {
          sh = img.width / dstAspect;
          sy = (img.height - sh) * 0.28;
        }

        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, sampleW, sampleH);
        const data = ctx.getImageData(0, 0, sampleW, sampleH).data;

        const posArr = startPosAttr.array as Float32Array;
        const colArr = colorAttr.array as Float32Array;
        const sizeArr = sizeAttr.array as Float32Array;
        const sampleRand = createSeededRandom(5513);

        for (let i = 0; i < count; i++) {
          if (roles[i] > 1.5) continue;

          // Rejection-sample brighter portrait features for crisp golden likeness
          let px = 0;
          let py = 0;
          let lum = 0.5;
          for (let attempt = 0; attempt < 4; attempt++) {
            px = Math.floor(sampleRand() * sampleW);
            py = Math.floor(sampleRand() * sampleH);
            const pIdx = (py * sampleW + px) * 4;
            const r = data[pIdx] / 255;
            const g = data[pIdx + 1] / 255;
            const b = data[pIdx + 2] / 255;
            lum = 0.299 * r + 0.587 * g + 0.114 * b;
            // Bias slightly toward center portrait & brighter regions
            const cx = (px / sampleW - 0.5) * 2;
            const cy = (py / sampleH - 0.5) * 2;
            const centerWeight = 1.0 - Math.min(1, Math.hypot(cx * 0.85, cy * 0.85)) * 0.35;
            if (sampleRand() < lum * 0.72 + centerWeight * 0.35) break;
          }

          const u = px / sampleW - 0.5;
          const v = 0.5 - py / sampleH;
          const i3 = i * 3;
          posArr[i3] = u * portraitW;
          posArr[i3 + 1] = v * portraitH;
          posArr[i3 + 2] = (lum - 0.5) * 0.65;

          // Map photo luminance into luminous golden gradient
          const tint = new THREE.Color().lerpColors(
            goldDeep,
            lum > 0.68 ? goldChampagne : goldPure,
            Math.min(1, 0.25 + lum * 0.85)
          );
          colArr[i3] = tint.r;
          colArr[i3 + 1] = tint.g;
          colArr[i3 + 2] = tint.b;

          sizeArr[i] = 1.45 + lum * 2.15;
        }

        startPosAttr.needsUpdate = true;
        colorAttr.needsUpdate = true;
        sizeAttr.needsUpdate = true;
      } catch {
        // Fallback to procedural portrait cloud if canvas read fails
      }
    };
    img.src = photoSrc;

    // Smooth mouse tracking
    const targetMouse = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let rafId: number | null = null;
    let lastTime = performance.now();
    let smoothProgress = progressRef.current;

    const animate = (now: number) => {
      if (disposed) return;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!reducedMotion) {
        uniforms.uTime.value += dt;
      }

      // Smoothly chase scroll progress for buttery 60fps morphing
      const rawProgress = progressRef.current;
      smoothProgress += (rawProgress - smoothProgress) * Math.min(1, dt * 11);

      // Phase mapping:
      // 0.00 -> 0.16: Particles materialize over Lucas's photo
      const appear = THREE.MathUtils.clamp(smoothProgress / 0.16, 0, 1);
      // 0.10 -> 0.72: Photo particles swirl and morph into 3D golden computer
      const morph = THREE.MathUtils.clamp((smoothProgress - 0.10) / 0.62, 0, 1);
      // 0.74 -> 0.94: Real Arruda OS screen illuminates inside the computer
      const osReveal = THREE.MathUtils.clamp((smoothProgress - 0.74) / 0.20, 0, 1);

      uniforms.uAppear.value = appear;
      uniforms.uMorph.value = morph;
      uniforms.uOsReveal.value = osReveal;

      uniforms.uMouse.value.x += (targetMouse.x - uniforms.uMouse.value.x) * 0.06;
      uniforms.uMouse.value.y += (targetMouse.y - uniforms.uMouse.value.y) * 0.06;

      // Subtle cinematic 3D angle during morph that aligns dead-center before OS boot
      const midSpin = Math.sin(morph * Math.PI) * 0.28 * (1 - osReveal);
      points.rotation.y = midSpin + uniforms.uMouse.value.x * 0.08 * (1 - osReveal * 0.8);
      points.rotation.x =
        Math.sin(morph * Math.PI) * 0.08 * (1 - osReveal) -
        uniforms.uMouse.value.y * 0.05 * (1 - osReveal * 0.8);

      // Slight dolly zoom into the monitor screen as OS boots
      camera.position.z = THREE.MathUtils.lerp(13.5, 10.8, osReveal);

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      const pr = getPixelRatio();
      uniforms.uPixelRatio.value = pr;
      renderer.setPixelRatio(pr);
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("resize", onResize, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [photoSrc, progressRef]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10"
    />
  );
}

export default GoldenMorphCanvas;
