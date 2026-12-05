"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

export interface FlightKeyframe {
  x: number;
  y: number;
  s: number;
  yaw: number;
  pitch: number;
  roll: number;
}

export interface VoxelCourierCanvasProps {
  mode?: "scroll" | "specimen";
  modelUrl?: string;
  sectionIds?: string[];
  className?: string;
}

const DEFAULT_SECTION_IDS = [
  "home",
  "about",
  "experience",
  "projects",
  "skills",
  "interests",
  "contact",
];

// Desktop flight path: hugs outer visual breathing room so copy stays unobstructed.
const DESKTOP_KEYFRAMES: FlightKeyframe[] = [
  { x: 0.56, y: 0.34, s: 0.78, yaw: 146, pitch: 5, roll: -4 },
  { x: 0.68, y: -0.18, s: 0.72, yaw: 158, pitch: 6, roll: 5 },
  { x: -0.72, y: 0.14, s: 0.70, yaw: 34, pitch: -5, roll: -6 },
  { x: 0.72, y: 0.24, s: 0.68, yaw: 150, pitch: 6, roll: 4 },
  { x: -0.72, y: -0.16, s: 0.70, yaw: 38, pitch: -5, roll: -5 },
  { x: 0.66, y: 0.26, s: 0.76, yaw: 138, pitch: 6, roll: 4 },
  { x: 0.44, y: 0.30, s: 0.84, yaw: 122, pitch: 4, roll: 0 },
];

// Mobile flight path (< 768px): compact scale tucked near upper/outer edges.
const MOBILE_KEYFRAMES: FlightKeyframe[] = [
  { x: 0.42, y: 0.46, s: 0.44, yaw: 146, pitch: 5, roll: -4 },
  { x: 0.44, y: 0.42, s: 0.40, yaw: 158, pitch: 6, roll: 5 },
  { x: -0.44, y: 0.44, s: 0.40, yaw: 34, pitch: -5, roll: -6 },
  { x: 0.44, y: 0.44, s: 0.38, yaw: 150, pitch: 6, roll: 4 },
  { x: -0.44, y: 0.44, s: 0.40, yaw: 38, pitch: -5, roll: -5 },
  { x: 0.42, y: 0.44, s: 0.42, yaw: 138, pitch: 6, roll: 4 },
  { x: 0.36, y: 0.42, s: 0.46, yaw: 122, pitch: 4, roll: 0 },
];

interface AnimatedWingRef {
  pivot: THREE.Object3D;
  baseX: number;
  baseY: number;
  baseZ: number;
  flapSign: number;
  phase: number;
  amplitude: number;
}

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

function easeCubicInOut(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function lerpAngle(a: number, b: number, t: number) {
  const d = ((((b - a + 540) % 360) + 360) % 360) - 180;
  return a + d * t;
}

function degToRad(deg: number) {
  return (deg * Math.PI) / 180;
}

export function VoxelCourierCanvas({
  mode = "scroll",
  modelUrl = "/models/voxel-packet-courier.glb",
  sectionIds = DEFAULT_SECTION_IDS,
  className = "",
}: VoxelCourierCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    let prefersReducedMotion = reducedMotionQuery.matches;

    let disposed = false;
    let rafId = 0;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      // Gracefully skip 3D rendering when WebGL context is unavailable.
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;

    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    camera.position.set(0, 0, mode === "specimen" ? 4.4 : 10);

    // Theme-synced lighting driven from CSS tokens in design-tokens.css.
    const hemiLight = new THREE.HemisphereLight(1, 1, 1.35);
    const keyLight = new THREE.DirectionalLight(1, 2.35);
    keyLight.position.set(3.2, 5.2, 6.0);
    const rimLight = new THREE.DirectionalLight(1, 1.85);
    rimLight.position.set(-5.0, 2.2, -4.0);
    scene.add(hemiLight, keyLight, rimLight);

    const syncThemeLighting = () => {
      const styles = getComputedStyle(document.documentElement);
      const isDark =
        document.documentElement.getAttribute("data-theme") === "dark";
      const skyToken = styles.getPropertyValue("--surface-sky-band").trim();
      const accentToken = styles.getPropertyValue("--accent-primary").trim();
      const canvasToken = styles.getPropertyValue("--surface-canvas").trim();

      if (isDark) {
        hemiLight.color.set(skyToken || "white");
        hemiLight.groundColor.set(canvasToken || "black");
        hemiLight.intensity = 1.05;
        keyLight.color.set(accentToken || "white");
        keyLight.intensity = 2.05;
        rimLight.color.set(skyToken || "white");
        rimLight.intensity = 2.35;
        renderer.toneMappingExposure = 1.06;
      } else {
        hemiLight.color.set(canvasToken || "white");
        hemiLight.groundColor.set(skyToken || "white");
        hemiLight.intensity = 1.38;
        keyLight.color.set("white");
        keyLight.intensity = 2.35;
        rimLight.color.set(accentToken || "white");
        rimLight.intensity = 1.75;
        renderer.toneMappingExposure = 1.14;
      }
    };
    syncThemeLighting();

    const themeObserver = new MutationObserver(syncThemeLighting);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    const flight = new THREE.Group();
    const beeRoot = new THREE.Group();
    const holder = new THREE.Group();
    beeRoot.add(holder);
    flight.add(beeRoot);
    scene.add(flight);

    const wings: AnimatedWingRef[] = [];
    let packetObj: THREE.Object3D | null = null;
    let packetBaseY = 0;
    let packetBaseRotY = 0;
    let modelLoaded = false;

    const getViewportSize = () => {
      if (mode === "specimen" && containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        return {
          width: Math.max(1, Math.floor(rect.width)),
          height: Math.max(1, Math.floor(rect.height)),
        };
      }
      return {
        width: Math.max(1, window.innerWidth),
        height: Math.max(1, window.innerHeight),
      };
    };

    const resize = () => {
      const { width, height } = getViewportSize();
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    resize();

    // Compute continuous section progress p in [0, N-1] from real DOM section anchors.
    const computeScrollProgress = () => {
      if (mode === "specimen") return 0;
      const anchors = sectionIds
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => Boolean(el));
      if (anchors.length < 2) return 0;

      const focusY = window.scrollY + window.innerHeight * 0.42;
      const centers = anchors.map((el) => {
        const rect = el.getBoundingClientRect();
        return window.scrollY + rect.top + Math.min(rect.height * 0.35, window.innerHeight * 0.35);
      });

      if (focusY <= centers[0]) return 0;
      const lastIdx = centers.length - 1;
      if (focusY >= centers[lastIdx]) return lastIdx;

      for (let i = 0; i < lastIdx; i++) {
        const a = centers[i];
        const b = centers[i + 1];
        if (focusY >= a && focusY <= b) {
          const span = Math.max(1, b - a);
          return i + clamp((focusY - a) / span, 0, 1);
        }
      }
      return 0;
    };

    const targetAt = (pRaw: number) => {
      const isMobile = window.innerWidth < 768;
      const keyframes = isMobile ? MOBILE_KEYFRAMES : DESKTOP_KEYFRAMES;
      const maxIdx = keyframes.length - 1;
      const p = Number.isFinite(pRaw) ? clamp(pRaw, 0, maxIdx) : 0;
      const i = Math.min(maxIdx - 1, Math.floor(p));
      const f = p - i;

      // Hold calmly near section focal zones and fly briskly across transitions.
      const t = easeCubicInOut(clamp((f - 0.12) / 0.76, 0, 1));
      const k0 = keyframes[i];
      const k1 = keyframes[i + 1];
      const arc = Math.sin(t * Math.PI);
      const dive = arc * (isMobile ? -0.08 : -0.18);

      return {
        x: lerp(k0.x, k1.x, t),
        y: lerp(k0.y, k1.y, t) + dive,
        s: lerp(k0.s, k1.s, t) * (1 + arc * 0.1),
        yaw: lerpAngle(k0.yaw, k1.yaw, t),
        pitch: lerp(k0.pitch, k1.pitch, t),
        roll: lerp(k0.roll, k1.roll, t),
        moving: arc,
      };
    };

    const initialTarget = targetAt(computeScrollProgress());
    const cur = {
      x: initialTarget.x,
      y: initialTarget.y,
      s: initialTarget.s,
      yaw: initialTarget.yaw,
      pitch: initialTarget.pitch,
      roll: initialTarget.roll,
    };
    const mouse = { tx: 0, ty: 0, sx: 0, sy: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      if (mode === "specimen" && containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          mouse.tx = clamp(((e.clientX - rect.left) / rect.width) * 2 - 1, -1, 1);
          mouse.ty = clamp(-(((e.clientY - rect.top) / rect.height) * 2 - 1), -1, 1);
        }
        return;
      }
      mouse.tx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      mouse.ty = -((e.clientY / Math.max(1, window.innerHeight)) * 2 - 1);
    };

    const handleReducedMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
      if (prefersReducedMotion && modelLoaded) {
        renderFrame(0.016, 0);
      }
    };

    const loader = new GLTFLoader();
    loader.load(
      modelUrl,
      (gltf) => {
        if (disposed) return;
        const model = gltf.scene;

        model.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            obj.frustumCulled = false;
            const mats = Array.isArray(obj.material)
              ? obj.material
              : [obj.material];
            for (const mat of mats) {
              if (mat instanceof THREE.MeshStandardMaterial) {
                mat.envMapIntensity = 0.72;
                if (mat.transparent) {
                  mat.side = THREE.DoubleSide;
                  mat.depthWrite = false;
                }
              }
            }
          }
        });

        // Register wing pivots & faint phase-offset motion-blur ghost wings.
        const wingSpecs = [
          { name: "WingPivot_R_Fore", isLeft: false, basePhase: 0, amp: 0.72 },
          { name: "WingPivot_L_Fore", isLeft: true, basePhase: 0, amp: 0.72 },
          { name: "WingPivot_R_Hind", isLeft: false, basePhase: -0.48, amp: 0.54 },
          { name: "WingPivot_L_Hind", isLeft: true, basePhase: -0.48, amp: 0.54 },
        ];

        for (const spec of wingSpecs) {
          const pivot = model.getObjectByName(spec.name);
          if (!pivot) continue;
          const flapSign = spec.isLeft ? -1 : 1;

          wings.push({
            pivot,
            baseX: pivot.rotation.x,
            baseY: pivot.rotation.y,
            baseZ: pivot.rotation.z,
            flapSign,
            phase: spec.basePhase,
            amplitude: spec.amp,
          });

          // Two faint phase-offset copies fake glassy wing motion blur like Melli.
          if (!prefersReducedMotion && pivot.parent) {
            for (const offset of [0.52, -0.52]) {
              const ghost = pivot.clone(true);
              ghost.name = `${spec.name}_Blur_${offset > 0 ? "A" : "B"}`;
              ghost.traverse((child) => {
                if (child instanceof THREE.Mesh) {
                  const sourceMats = Array.isArray(child.material)
                    ? child.material
                    : [child.material];
                  const ghostMats = sourceMats.map((m) => {
                    const cloned = m.clone();
                    cloned.transparent = true;
                    cloned.depthWrite = false;
                    cloned.opacity = Math.min(0.24, (m.opacity ?? 1) * 0.28);
                    return cloned;
                  });
                  child.material = Array.isArray(child.material)
                    ? ghostMats
                    : ghostMats[0];
                }
              });
              pivot.parent.add(ghost);
              wings.push({
                pivot: ghost,
                baseX: ghost.rotation.x,
                baseY: ghost.rotation.y,
                baseZ: ghost.rotation.z,
                flapSign,
                phase: spec.basePhase + offset,
                amplitude: spec.amp,
              });
            }
          }
        }

        const pkt = model.getObjectByName("Packet_Cube");
        if (pkt) {
          packetObj = pkt;
          packetBaseY = pkt.position.y;
          packetBaseRotY = pkt.rotation.y;
        }

        // Turn glTF +Z head onto +X so Melli flight yaw/pitch/roll aligns identically.
        model.rotation.set(0, Math.PI / 2, 0);
        holder.add(model);

        const box = new THREE.Box3().setFromObject(holder);
        const size = box.getSize(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z, 0.001);
        model.scale.setScalar(1 / maxDim);

        const centeredBox = new THREE.Box3().setFromObject(holder);
        const center = centeredBox.getCenter(new THREE.Vector3());
        model.position.sub(center);

        modelLoaded = true;
        setReady(true);

        if (prefersReducedMotion) {
          renderFrame(0.016, 0);
        }
      },
      undefined,
      () => {
        // Keep page unaffected if model fails to stream.
      }
    );

    const clock = new THREE.Clock();
    let elapsed = 0;

    const renderFrame = (dt: number, t: number) => {
      if (!modelLoaded) return;

      const halfH = Math.tan(degToRad(camera.fov / 2)) * camera.position.z;
      const halfW = halfH * camera.aspect;

      if (mode === "specimen") {
        const km = 1 - Math.exp(-dt * 3.0);
        mouse.sx = lerp(mouse.sx, mouse.tx, km);
        mouse.sy = lerp(mouse.sy, mouse.ty, km);

        const hover = prefersReducedMotion ? 0 : Math.sin(t * 2.2) * 0.05;
        flight.position.set(mouse.sx * 0.14, hover + mouse.sy * 0.1, 0);
        flight.scale.setScalar(halfH * 1.15);
        flight.rotation.set(
          0,
          -degToRad(132 + (prefersReducedMotion ? 0 : Math.sin(t * 0.7) * 14) + mouse.sx * 18),
          0
        );
        beeRoot.rotation.set(
          degToRad(prefersReducedMotion ? 0 : Math.sin(t * 1.6) * 4),
          0,
          degToRad(4 + mouse.sy * 8),
          "YZX"
        );

        const freq = Math.PI * 2 * 14;
        for (const w of wings) {
          const wave = prefersReducedMotion ? 0.15 : Math.sin(t * freq + w.phase);
          w.pivot.rotation.z = w.baseZ + w.flapSign * wave * w.amplitude;
          w.pivot.rotation.x = w.baseX + wave * 0.14;
        }
        if (packetObj && !prefersReducedMotion) {
          packetObj.position.y = packetBaseY + Math.sin(t * 3.0) * 0.016;
          packetObj.rotation.y = packetBaseRotY + Math.sin(t * 1.5) * 0.12;
        }
        renderer.render(scene, camera);
        return;
      }

      const target = targetAt(computeScrollProgress());
      const prevX = cur.x;
      const prevY = cur.y;

      if (prefersReducedMotion) {
        cur.x = target.x;
        cur.y = target.y;
        cur.s = target.s;
        cur.yaw = target.yaw;
        cur.pitch = target.pitch;
        cur.roll = target.roll;
      } else {
        const k = 1 - Math.exp(-dt * 3.4);
        const kYaw = 1 - Math.exp(-dt * 2.8);
        cur.x = lerp(cur.x, target.x, k);
        cur.y = lerp(cur.y, target.y, k);
        cur.s = lerp(cur.s, target.s, k);
        cur.pitch = lerp(cur.pitch, target.pitch, k);
        cur.roll = lerp(cur.roll, target.roll, k);
        cur.yaw = lerpAngle(cur.yaw, target.yaw, kYaw);

        const km = 1 - Math.exp(-dt * 2.2);
        mouse.sx = lerp(mouse.sx, mouse.tx, km);
        mouse.sy = lerp(mouse.sy, mouse.ty, km);
      }

      const safeDt = Math.max(dt, 0.008);
      const vx = prefersReducedMotion ? 0 : (cur.x - prevX) / safeDt;
      const vy = prefersReducedMotion ? 0 : (cur.y - prevY) / safeDt;

      const hover = prefersReducedMotion
        ? 0
        : Math.sin(t * 2.1) * 0.04 + Math.sin(t * 3.7) * 0.012;

      flight.position.set(
        cur.x * halfW + (prefersReducedMotion ? 0 : Math.sin(t * 1.3) * 0.035) + mouse.sx * 0.12,
        cur.y * halfH + hover * halfH * 0.45 + mouse.sy * 0.08,
        prefersReducedMotion ? 0 : Math.sin(t * 0.9) * 0.14
      );

      flight.scale.setScalar(halfH * 2 * 0.28 * cur.s);
      flight.rotation.set(0, -degToRad(cur.yaw + mouse.sx * 12), 0);

      const pitch =
        cur.pitch -
        clamp(vy * 20, -26, 26) +
        (prefersReducedMotion ? 0 : Math.sin(t * 2.1 + 1) * 2.8) +
        mouse.sy * 6;
      const roll =
        cur.roll +
        clamp(vx * 16, -28, 28) +
        (prefersReducedMotion ? 0 : Math.sin(t * 1.7) * 3.5);

      beeRoot.rotation.set(degToRad(roll), 0, degToRad(pitch), "YZX");

      const freq = Math.PI * 2 * (15 + target.moving * 6);
      for (const w of wings) {
        const wave = prefersReducedMotion ? 0.12 : Math.sin(t * freq + w.phase);
        w.pivot.rotation.z = w.baseZ + w.flapSign * wave * w.amplitude;
        w.pivot.rotation.x = w.baseX + wave * 0.14;
      }

      if (packetObj && !prefersReducedMotion) {
        packetObj.position.y = packetBaseY + Math.sin(t * 3.1) * 0.016;
        packetObj.rotation.y = packetBaseRotY + Math.sin(t * 1.6) * 0.1;
      }

      renderer.render(scene, camera);
    };

    const tick = () => {
      if (disposed) return;
      rafId = window.requestAnimationFrame(tick);
      if (document.hidden || !modelLoaded) return;

      const dt = Math.min(clock.getDelta(), 0.05);
      if (prefersReducedMotion) return;
      elapsed += dt;
      renderFrame(dt, elapsed);
    };

    const handleScrollReduced = () => {
      if (prefersReducedMotion && modelLoaded) {
        renderFrame(0.016, 0);
      }
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", handleScrollReduced, { passive: true });
    reducedMotionQuery.addEventListener("change", handleReducedMotionChange);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScrollReduced);
      reducedMotionQuery.removeEventListener("change", handleReducedMotionChange);
      envTarget.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, [mode, modelUrl, sectionIds]);

  if (mode === "specimen") {
    return (
      <div
        ref={containerRef}
        className={`relative h-72 w-full overflow-hidden border-2 border-[var(--border-default)] bg-[var(--surface-muted)] ${className}`}
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={`h-full w-full transition-opacity duration-700 ${
            ready ? "opacity-100" : "opacity-0"
          }`}
        />
        {!ready && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center font-mono text-xs text-[var(--ink-secondary)]">
            Loading 3D Voxel Packet-Courier...
          </div>
        )}
      </div>
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-20 h-full w-full transition-opacity duration-1000 ${
        ready ? "opacity-100" : "opacity-0"
      } ${className}`}
    />
  );
}
