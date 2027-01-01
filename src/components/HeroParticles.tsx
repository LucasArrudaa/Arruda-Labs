import { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const VERTEX_SHADER = /* glsl */ `
  attribute float aSize;
  attribute float aAlpha;
  attribute float aPhase;
  attribute vec3 aColor;
  attribute vec3 aDisperse;

  uniform float uPixelRatio;
  uniform float uTime;
  uniform float uScroll;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = aColor;

    // Gentle organic breathing drift
    vec3 pos = position;
    pos.x += sin(uTime * 0.45 + aPhase) * 0.08;
    pos.y += cos(uTime * 0.38 + aPhase * 1.3) * 0.08;
    pos.z += sin(uTime * 0.3 + aPhase * 0.7) * 0.12;

    // Scroll-driven outward dispersion
    float easeScroll = uScroll * uScroll;
    pos += aDisperse * easeScroll * 6.5;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float depthScale = 18.0 / max(-mvPosition.z, 1.0);
    float scatterSize = 1.0 + easeScroll * 0.45;
    gl_PointSize = clamp(aSize * depthScale * uPixelRatio * scatterSize, 1.2, 16.0);

    // Subtle twinkle + smooth fade out on scroll
    float twinkle = 0.88 + 0.12 * sin(uTime * 1.1 + aPhase * 2.1);
    float scrollFade = 1.0 - smoothstep(0.08, 0.92, uScroll);
    vAlpha = aAlpha * twinkle * scrollFade;
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    if (vAlpha <= 0.004) discard;

    vec2 uv = gl_PointCoord - vec2(0.5);
    float dist = length(uv);
    if (dist > 0.5) discard;

    // Soft circular dot with subtle core glow
    float softEdge = smoothstep(0.5, 0.08, dist);
    float core = smoothstep(0.24, 0.0, dist) * 0.35;
    float alpha = (softEdge * 0.85 + core) * vAlpha;

    gl_FragColor = vec4(vColor, alpha);
  }
`;

export function HeroParticles() {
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
      46,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.z = 14;

    // Compute visible world bounds at z = 0
    const getWorldBounds = () => {
      const vFov = THREE.MathUtils.degToRad(camera.fov);
      const height = 2 * Math.tan(vFov / 2) * camera.position.z;
      const width = height * camera.aspect;
      return { width, height };
    };

    const bounds = getWorldBounds();

    // Architectural matrix + diffused geometric "A" constellation
    const cols = isSmallScreen ? 20 : 34;
    const rows = isSmallScreen ? 12 : 18;
    const gridCount = cols * rows;
    const silhouetteCount = isSmallScreen ? 90 : 210;
    const totalCount = gridCount + silhouetteCount;

    const basePositions = new Float32Array(totalCount * 3);
    const positions = new Float32Array(totalCount * 3);
    const velocities = new Float32Array(totalCount * 3);
    const disperse = new Float32Array(totalCount * 3);
    const colors = new Float32Array(totalCount * 3);
    const sizes = new Float32Array(totalCount);
    const alphas = new Float32Array(totalCount);
    const phases = new Float32Array(totalCount);

    // Discreet palette: translucent gray/white + sparse amber accent
    const colorWhite = new THREE.Color("#E4E4E7");
    const colorGrayLight = new THREE.Color("#A1A1AA");
    const colorGrayMid = new THREE.Color("#71717A");
    const colorAmber = new THREE.Color("#F59E0B");
    const colorAmberSoft = new THREE.Color("#FBBF24");

    // Seeded pseudo-random for deterministic layout across reloads
    let seed = 4219;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const spreadW = bounds.width * 1.12;
    const spreadH = bounds.height * 1.08;

    let idx = 0;

    // 1. Subtle architectural matrix cloud
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const u = cols > 1 ? c / (cols - 1) - 0.5 : 0;
        const v = rows > 1 ? r / (rows - 1) - 0.5 : 0;

        const jitterX = (rand() - 0.5) * 0.28;
        const jitterY = (rand() - 0.5) * 0.28;
        const x = u * spreadW + jitterX;
        const y = v * spreadH + jitterY;
        const waveZ =
          Math.sin(u * Math.PI * 2.2) * Math.cos(v * Math.PI * 1.8) * 1.15 +
          (rand() - 0.5) * 0.7;

        const i3 = idx * 3;
        basePositions[i3] = x;
        basePositions[i3 + 1] = y;
        basePositions[i3 + 2] = waveZ;

        positions[i3] = x;
        positions[i3 + 1] = y;
        positions[i3 + 2] = waveZ;

        // Outward dispersion vector for scroll transition
        const angle = Math.atan2(y, x) + (rand() - 0.5) * 0.9;
        const radial = 0.45 + rand() * 0.95;
        disperse[i3] = Math.cos(angle) * radial;
        disperse[i3 + 1] = Math.sin(angle) * radial + 0.35;
        disperse[i3 + 2] = (rand() - 0.35) * 1.4;

        // Keep left headline area extra subtle so text stays ultra-legible
        const inTextZone = u < -0.05 && Math.abs(v) < 0.36;
        const accentRoll = rand();
        let col: THREE.Color;
        let alpha: number;
        let size: number;

        if (accentRoll > 0.915) {
          col = accentRoll > 0.96 ? colorAmberSoft : colorAmber;
          alpha = inTextZone ? 0.26 : 0.46;
          size = 1.9 + rand() * 1.2;
        } else if (accentRoll > 0.55) {
          col = colorGrayLight;
          alpha = inTextZone ? 0.14 : 0.26;
          size = 1.3 + rand() * 0.9;
        } else if (accentRoll > 0.22) {
          col = colorGrayMid;
          alpha = inTextZone ? 0.12 : 0.22;
          size = 1.1 + rand() * 0.8;
        } else {
          col = colorWhite;
          alpha = inTextZone ? 0.15 : 0.28;
          size = 1.2 + rand() * 0.7;
        }

        colors[i3] = col.r;
        colors[i3 + 1] = col.g;
        colors[i3 + 2] = col.b;
        alphas[idx] = alpha;
        sizes[idx] = size;
        phases[idx] = rand() * Math.PI * 2;
        idx++;
      }
    }

    // 2. Subtle geometric "A" / architectural prism silhouette floating behind right side
    const offsetX = isSmallScreen ? 0 : bounds.width * 0.19;
    const scaleA = isSmallScreen ? 2.5 : 3.35;
    for (let s = 0; s < silhouetteCount; s++) {
      const seg = rand();
      let sx = 0;
      let sy = 0;

      if (seg < 0.42) {
        // Left diagonal leg of "A"
        const t = rand();
        sx = THREE.MathUtils.lerp(-0.85, 0, t);
        sy = THREE.MathUtils.lerp(-1.0, 1.0, t);
      } else if (seg < 0.84) {
        // Right diagonal leg of "A"
        const t = rand();
        sx = THREE.MathUtils.lerp(0.85, 0, t);
        sy = THREE.MathUtils.lerp(-1.0, 1.0, t);
      } else {
        // Crossbar
        const t = rand();
        sx = THREE.MathUtils.lerp(-0.46, 0.46, t);
        sy = -0.18 + (rand() - 0.5) * 0.08;
      }

      const x = offsetX + sx * scaleA + (rand() - 0.5) * 0.42;
      const y = sy * scaleA + (rand() - 0.5) * 0.42;
      const z = (rand() - 0.5) * 1.4 - 0.3;

      const i3 = idx * 3;
      basePositions[i3] = x;
      basePositions[i3 + 1] = y;
      basePositions[i3 + 2] = z;

      positions[i3] = x;
      positions[i3 + 1] = y;
      positions[i3 + 2] = z;

      const angle = Math.atan2(y, x - offsetX) + (rand() - 0.5) * 0.6;
      const radial = 0.7 + rand() * 1.1;
      disperse[i3] = Math.cos(angle) * radial;
      disperse[i3 + 1] = Math.sin(angle) * radial + 0.4;
      disperse[i3 + 2] = (rand() - 0.2) * 1.8;

      const isAmber = rand() > 0.76;
      const col = isAmber
        ? rand() > 0.5
          ? colorAmber
          : colorAmberSoft
        : colorWhite;
      colors[i3] = col.r;
      colors[i3 + 1] = col.g;
      colors[i3 + 2] = col.b;
      alphas[idx] = isAmber ? 0.52 : 0.3;
      sizes[idx] = isAmber ? 2.1 + rand() * 1.1 : 1.4 + rand() * 0.8;
      phases[idx] = rand() * Math.PI * 2;
      idx++;
    }

    const geometry = new THREE.BufferGeometry();
    const positionAttr = new THREE.BufferAttribute(positions, 3);
    positionAttr.setUsage(THREE.DynamicDrawUsage);
    geometry.setAttribute("position", positionAttr);
    geometry.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute("aDisperse", new THREE.BufferAttribute(disperse, 3));
    geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute("aAlpha", new THREE.BufferAttribute(alphas, 1));
    geometry.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));

    const uniforms = {
      uPixelRatio: { value: getPixelRatio() },
      uTime: { value: 0 },
      uScroll: { value: 0 },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // Mouse tracking in world plane z = 0
    const mouse = {
      active: false,
      x: 9999,
      y: 9999,
      targetX: 9999,
      targetY: 9999,
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      const b = getWorldBounds();
      mouse.targetX = nx * (b.width * 0.5);
      mouse.targetY = ny * (b.height * 0.5);
      if (!mouse.active) {
        mouse.x = mouse.targetX;
        mouse.y = mouse.targetY;
      }
      mouse.active = true;
    };

    const onPointerLeave = () => {
      mouse.active = false;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);

    // ScrollTrigger to disperse & fade out particles when leaving Hero
    let scrollProgress = 0;
    let rafId: number | null = null;
    let isPaused = false;
    let lastTime = performance.now();

    const startLoop = () => {
      if (reducedMotion || rafId !== null || document.hidden || isPaused) {
        return;
      }
      lastTime = performance.now();
      rafId = requestAnimationFrame(animate);
    };

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const heroEl = document.getElementById("topo");
    const scrollTrigger = ScrollTrigger.create({
      trigger: heroEl || document.body,
      start: "top top",
      end: heroEl ? "bottom top" : "+=800",
      scrub: true,
      onUpdate: (self) => {
        scrollProgress = self.progress;
        uniforms.uScroll.value = scrollProgress;

        // Completely pause WebGL loop when faded out to save CPU/GPU
        if (scrollProgress >= 0.96) {
          isPaused = true;
          container.style.visibility = "hidden";
          stopLoop();
        } else {
          container.style.visibility = "visible";
          if (isPaused) {
            isPaused = false;
            if (reducedMotion) {
              renderer.render(scene, camera);
            } else {
              startLoop();
            }
          } else if (reducedMotion) {
            renderer.render(scene, camera);
          }
        }
      },
    });

    const repelRadius = isSmallScreen ? 2.1 : 2.85;
    const repelRadiusSq = repelRadius * repelRadius;

    const animate = (now: number) => {
      if (isPaused || document.hidden) {
        rafId = null;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      uniforms.uTime.value += dt;

      // Smooth cursor interpolation
      if (mouse.active) {
        mouse.x += (mouse.targetX - mouse.x) * 0.16;
        mouse.y += (mouse.targetY - mouse.y) * 0.16;
      }

      const posArr = positionAttr.array as Float32Array;
      const spring = 3.8 * dt;
      const damping = Math.pow(0.84, dt * 60);
      const interactionStrength = 1 - Math.min(scrollProgress * 1.3, 1);

      for (let i = 0; i < totalCount; i++) {
        const i3 = i * 3;
        const bx = basePositions[i3];
        const by = basePositions[i3 + 1];
        const bz = basePositions[i3 + 2];

        let px = posArr[i3];
        let py = posArr[i3 + 1];
        let pz = posArr[i3 + 2];

        let vx = velocities[i3];
        let vy = velocities[i3 + 1];
        let vz = velocities[i3 + 2];

        // Mouse proximity scatter / dissolve
        if (mouse.active && interactionStrength > 0.05) {
          const dx = px - mouse.x;
          const dy = py - mouse.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < repelRadiusSq && distSq > 0.0001) {
            const dist = Math.sqrt(distSq);
            const force =
              Math.pow(1 - dist / repelRadius, 1.8) * 14.5 * interactionStrength * dt;
            const invDist = 1 / dist;
            // Radial push + slight swirl so dispersion feels fluid
            vx += (dx * invDist - dy * invDist * 0.22) * force;
            vy += (dy * invDist + dx * invDist * 0.22) * force;
            vz += force * 0.55;
          }
        }

        // Spring back to architectural base position
        vx += (bx - px) * spring;
        vy += (by - py) * spring;
        vz += (bz - pz) * spring;

        vx *= damping;
        vy *= damping;
        vz *= damping;

        px += vx * dt * 8.5;
        py += vy * dt * 8.5;
        pz += vz * dt * 8.5;

        posArr[i3] = px;
        posArr[i3 + 1] = py;
        posArr[i3 + 2] = pz;

        velocities[i3] = vx;
        velocities[i3 + 1] = vy;
        velocities[i3 + 2] = vz;
      }

      positionAttr.needsUpdate = true;

      // Subtle parallax tilt on the whole cloud
      if (mouse.active) {
        points.rotation.y += ((mouse.x * 0.012) - points.rotation.y) * 0.04;
        points.rotation.x += ((-mouse.y * 0.012) - points.rotation.x) * 0.04;
      } else {
        points.rotation.y += (0 - points.rotation.y) * 0.03;
        points.rotation.x += (0 - points.rotation.x) * 0.03;
      }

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
      if (reducedMotion && !isPaused) {
        renderer.render(scene, camera);
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    if (reducedMotion) {
      renderer.render(scene, camera);
    } else {
      startLoop();
    }

    return () => {
      stopLoop();
      scrollTrigger.kill();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}

export default HeroParticles;
