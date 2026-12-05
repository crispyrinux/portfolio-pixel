"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import {
  pixelLineFragmentShader,
  pixelLineVertexShader,
  pixelSparksFragmentShader,
  pixelSparksVertexShader,
} from "./pixelCursorShaders";

export interface PixelCursorTrailProps {
  mode?: "global" | "specimen";
  lineSize?: number;
  maxOpacity?: number;
  sparklesCount?: number;
  className?: string;
}

interface TrailPoint {
  v: THREE.Vector3;
  opacity: number;
  velocityOpacity: number;
  uvy: number;
  mouseMixer: number;
}

interface InterpolatedPoint extends TrailPoint {
  n: THREE.Vector3;
}

interface PixelSpark {
  v: THREE.Vector3;
  opacity: number;
  mouseMixer: number;
  vel: THREE.Vector3;
  size: number;
  variant: number;
}

function catmullRom(
  p0: number,
  p1: number,
  p2: number,
  p3: number,
  t: number
): number {
  const t2 = t * t;
  const a = -0.5 * p0 + 1.5 * p1 - 1.5 * p2 + 0.5 * p3;
  const b = p0 - 2.5 * p1 + 2.0 * p2 - 0.5 * p3;
  const c = -0.5 * p0 + 0.5 * p2;
  const d = p1;
  return a * t * t2 + b * t2 + c * t + d;
}

export function PixelCursorTrail({
  mode = "global",
  lineSize = 0.095,
  maxOpacity = 0.88,
  sparklesCount = 46,
  className = "",
}: PixelCursorTrailProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const finePointerQuery = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );
    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (!finePointerQuery.matches || reducedMotionQuery.matches) {
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: false,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(pixelRatio);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 1, 1000);
    camera.position.set(0, 0, 60);

    const getBounds = () => {
      if (mode === "specimen" && containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        return {
          left: rect.left,
          top: rect.top,
          width: Math.max(1, Math.floor(rect.width)),
          height: Math.max(1, Math.floor(rect.height)),
        };
      }
      return {
        left: 0,
        top: 0,
        width: Math.max(1, window.innerWidth),
        height: Math.max(1, window.innerHeight),
      };
    };

    let bounds = getBounds();
    let aspectRatio = bounds.width / bounds.height;

    const uColorPrimary = new THREE.Color();
    const uColorActive = new THREE.Color();
    const uColorInk = new THREE.Color();

    const syncThemeColors = () => {
      const styles = getComputedStyle(document.documentElement);
      const sky = styles.getPropertyValue("--accent-secondary").trim();
      const canary = styles.getPropertyValue("--accent-primary").trim();
      const ink = styles.getPropertyValue("--ink-primary").trim();

      uColorPrimary.set(sky || "deepskyblue");
      uColorActive.set(canary || "yellow");
      uColorInk.set(ink || "black");
    };
    syncThemeColors();

    const lineMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uResolution: { value: new THREE.Vector2(bounds.width, bounds.height) },
        uUVYheadStart: { value: 0 },
        uUVYheadLength: { value: 0 },
        uCumulativeY: { value: 0 },
        uMaxOpacity: { value: maxOpacity },
        uPixelSize: { value: Math.max(3, Math.round(4 * pixelRatio)) },
        uColorPrimary: { value: uColorPrimary },
        uColorActive: { value: uColorActive },
        uColorInk: { value: uColorInk },
      },
      side: THREE.DoubleSide,
      transparent: true,
      depthTest: false,
      vertexShader: pixelLineVertexShader,
      fragmentShader: pixelLineFragmentShader,
    });

    const sparklesMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uResolution: { value: new THREE.Vector2(bounds.width, bounds.height) },
        uPixelRatio: { value: pixelRatio },
        uColorPrimary: { value: uColorPrimary },
        uColorActive: { value: uColorActive },
        uColorInk: { value: uColorInk },
      },
      transparent: true,
      depthTest: false,
      vertexShader: pixelSparksVertexShader,
      fragmentShader: pixelSparksFragmentShader,
    });

    const resize = () => {
      bounds = getBounds();
      aspectRatio = bounds.width / bounds.height;
      camera.aspect = aspectRatio;
      camera.updateProjectionMatrix();
      lineMaterial.uniforms.uResolution.value.set(bounds.width, bounds.height);
      sparklesMaterial.uniforms.uResolution.value.set(
        bounds.width,
        bounds.height
      );
      renderer.setSize(bounds.width, bounds.height, false);
    };
    resize();

    const themeObserver = new MutationObserver(syncThemeColors);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    const lineExpFactor = 0.56;
    const speedExpFactor = 0.78;
    const opacityDecrement = 0.68;

    const clock = new THREE.Clock();
    let sparkSeq = 0;
    let isPointerDown = false;
    let pointerActive = false;
    let mouseMixer = 0;
    let cumulativeY = 0;
    let headStartY = 0;
    let smoothedSpeed = 0;
    let hasRenderedContent = false;
    let rafId = 0;
    let destroyed = false;

    let trailPoints: TrailPoint[] = [];
    let sparkles: PixelSpark[] = [];
    let targetPos = new THREE.Vector3(0, 0, 0);
    let currentPos = new THREE.Vector3(0, 0, 0);

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      bounds = getBounds();
      const localX = e.clientX - bounds.left;
      const localY = e.clientY - bounds.top;

      if (
        mode === "specimen" &&
        (localX < 0 || localX > bounds.width || localY < 0 || localY > bounds.height)
      ) {
        return;
      }

      const ndcX = (localX / bounds.width) * 2 - 1;
      const ndcY = ((bounds.height - localY) / bounds.height) * 2 - 1;
      targetPos = new THREE.Vector3(ndcX * aspectRatio, ndcY, 0);

      if (!pointerActive) {
        currentPos = targetPos.clone();
        pointerActive = true;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" || e.pointerType === "pen") {
        isPointerDown = true;
      }
    };

    const onPointerUp = () => {
      isPointerDown = false;
    };

    const decayParticles = (dt: number) => {
      for (const point of trailPoints) {
        point.opacity -= dt * opacityDecrement;
      }
      trailPoints = trailPoints.filter((point, index) =>
        trailPoints.length > index + 1
          ? point.opacity > -0.15 || trailPoints[index + 1].opacity > -0.15
          : point.opacity > -0.15
      );

      for (const spark of sparkles) {
        spark.opacity -= dt * opacityDecrement * 1.75;
      }
      sparkles = sparkles.filter((spark) => spark.opacity > 0);
    };

    const rebuildLineMesh = () => {
      const existing = scene.getObjectByName("pixel-line") as
        | THREE.Mesh
        | undefined;
      if (existing) {
        existing.geometry.dispose();
        scene.remove(existing);
      }
      if (trailPoints.length < 3) return;

      const interpolated: InterpolatedPoint[] = [];
      const ghostStart: TrailPoint = {
        v: trailPoints[0].v
          .clone()
          .add(
            trailPoints[1].v
              .clone()
              .sub(trailPoints[0].v)
              .normalize()
              .multiplyScalar(-0.02)
          ),
        opacity: trailPoints[0].opacity,
        velocityOpacity: trailPoints[0].velocityOpacity,
        uvy: trailPoints[0].uvy,
        mouseMixer: trailPoints[0].mouseMixer,
      };

      trailPoints.splice(0, 0, ghostStart);

      for (let i = 1; i < trailPoints.length - 2; i++) {
        const p0 = trailPoints[i - 1].v;
        const p1 = trailPoints[i].v;
        const p2 = trailPoints[i + 1].v;
        const p3 = trailPoints[i + 2].v;

        const d0 = p0.clone().sub(p1).normalize();
        const d1 = p1.clone().sub(p2).normalize();
        const d2 = p2.clone().sub(p3).normalize();

        const dotA = d0.dot(d1);
        const dotB = d0.dot(d2);
        const curvature = ((dotA < dotB ? dotA : dotB) * -1 + 1) / 2;
        const subdivisions = Math.max(Math.round(24 * curvature), 1);
        const startIdx = i === 1 ? 0 : 1;

        for (let s = startIdx; s <= subdivisions; s++) {
          const f = s / subdivisions;
          interpolated.push({
            v: new THREE.Vector3(
              catmullRom(p0.x, p1.x, p2.x, p3.x, f),
              catmullRom(p0.y, p1.y, p2.y, p3.y, f),
              0
            ),
            opacity:
              trailPoints[i].opacity * (1 - f) + trailPoints[i + 1].opacity * f,
            velocityOpacity:
              trailPoints[i].velocityOpacity * (1 - f) +
              trailPoints[i + 1].velocityOpacity * f,
            uvy: trailPoints[i].uvy * (1 - f) + trailPoints[i + 1].uvy * f,
            mouseMixer:
              trailPoints[i].mouseMixer * (1 - f) +
              trailPoints[i + 1].mouseMixer * f,
            n: new THREE.Vector3(0, 0, 0),
          });
        }
      }

      trailPoints.shift();
      if (interpolated.length < 2) return;

      for (let i = 1; i < interpolated.length - 1; i++) {
        const dir = interpolated[i - 1].v
          .clone()
          .sub(interpolated[i + 1].v)
          .normalize();
        interpolated[i].n.set(-dir.y, dir.x, 0);
      }
      {
        const dir = interpolated[0].v
          .clone()
          .sub(interpolated[1].v)
          .normalize();
        interpolated[0].n.set(-dir.y, dir.x, 0);
      }
      {
        const last = interpolated.length - 1;
        const dir = interpolated[last - 1].v
          .clone()
          .sub(interpolated[last].v)
          .normalize();
        interpolated[last].n.set(-dir.y, dir.x, 0);
      }

      const positions: number[] = [];
      const uvs: number[] = [];
      const fxAttr: number[] = [];

      for (let i = 0; i < interpolated.length - 1; i++) {
        const a = interpolated[i];
        const b = interpolated[i + 1];

        const v0 = a.v.clone().sub(a.n.clone().multiplyScalar(lineSize));
        const v1 = a.v.clone().add(a.n.clone().multiplyScalar(lineSize));
        const v2 = b.v.clone().sub(b.n.clone().multiplyScalar(lineSize));
        const v3 = b.v.clone().add(b.n.clone().multiplyScalar(lineSize));

        positions.push(
          v0.x, v0.y, v0.z,
          v1.x, v1.y, v1.z,
          v2.x, v2.y, v2.z,
          v1.x, v1.y, v1.z,
          v2.x, v2.y, v2.z,
          v3.x, v3.y, v3.z
        );

        uvs.push(
          1, a.uvy,
          0, a.uvy,
          1, b.uvy,
          0, a.uvy,
          1, b.uvy,
          0, b.uvy
        );

        const alphaA = a.opacity * a.velocityOpacity;
        const alphaB = b.opacity * b.velocityOpacity;

        fxAttr.push(
          alphaA, a.mouseMixer, 0, 0,
          alphaA, a.mouseMixer, 0, 0,
          alphaB, b.mouseMixer, 0, 0,
          alphaA, a.mouseMixer, 0, 0,
          alphaB, b.mouseMixer, 0, 0,
          alphaB, b.mouseMixer, 0, 0
        );
      }

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute(
        "position",
        new THREE.BufferAttribute(new Float32Array(positions), 3)
      );
      geometry.setAttribute(
        "fx",
        new THREE.BufferAttribute(new Float32Array(fxAttr), 4)
      );
      geometry.setAttribute(
        "uv",
        new THREE.BufferAttribute(new Float32Array(uvs), 2)
      );

      const mesh = new THREE.Mesh(geometry, lineMaterial);
      mesh.name = "pixel-line";
      scene.add(mesh);
    };

    const rebuildSparklesMesh = () => {
      const existing = scene.getObjectByName("pixel-sparks") as
        | THREE.Points
        | undefined;
      if (existing) {
        existing.geometry.dispose();
        scene.remove(existing);
      }
      if (sparkles.length === 0) return;

      const positions: number[] = [];
      const fxAttr: number[] = [];

      for (const p of sparkles) {
        p.vel.x *= 0.94;
        p.vel.y *= 0.94;
        p.v.add(p.vel);

        const alpha =
          (p.opacity > 0.7 ? 1 - (p.opacity - 0.7) / 0.3 : p.opacity / 0.7) *
          0.9;
        positions.push(p.v.x, p.v.y, p.v.z);
        fxAttr.push(alpha, p.mouseMixer, p.size, p.variant);
      }

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute(
        "position",
        new THREE.BufferAttribute(new Float32Array(positions), 3)
      );
      geometry.setAttribute(
        "fx",
        new THREE.BufferAttribute(new Float32Array(fxAttr), 4)
      );

      const points = new THREE.Points(geometry, sparklesMaterial);
      points.name = "pixel-sparks";
      scene.add(points);
    };

    const animate = () => {
      if (destroyed) return;
      rafId = window.requestAnimationFrame(animate);
      if (document.hidden || reducedMotionQuery.matches) return;

      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      if (isPointerDown) {
        mouseMixer = Math.min(mouseMixer + dt * 9, 1);
      } else {
        mouseMixer = Math.max(mouseMixer - dt * 9, 0);
      }

      if (pointerActive) {
        const nextPos = new THREE.Vector3(
          targetPos.x * lineExpFactor + currentPos.x * (1 - lineExpFactor),
          targetPos.y * lineExpFactor + currentPos.y * (1 - lineExpFactor),
          0
        );
        const stepDist = currentPos.distanceTo(nextPos);
        smoothedSpeed =
          smoothedSpeed * speedExpFactor + stepDist * (1 - speedExpFactor);

        if (stepDist > 0.0012) {
          cumulativeY += stepDist;
          const velocityOpacity = Math.min(smoothedSpeed * 38, 1);

          trailPoints.push({
            v: nextPos,
            opacity: 1,
            velocityOpacity,
            uvy: cumulativeY,
            mouseMixer,
          });

          const spawnCount = Math.min(
            5,
            Math.floor((stepDist + 0.006) * sparklesCount)
          );
          const backDir = currentPos.clone().sub(nextPos).normalize();

          for (let i = 0; i < spawnCount; i++) {
            const colorParity = sparkSeq % 2;
            const shapeOffset = Math.random() >= 0.5 ? 2 : 0;
            sparkSeq += 1;

            sparkles.push({
              v: nextPos
                .clone()
                .add(
                  new THREE.Vector3(
                    (Math.random() - 0.5) * 0.18,
                    (Math.random() - 0.5) * 0.18,
                    0
                  )
                )
                .add(backDir.clone().multiplyScalar(0.06)),
              opacity: 0.95 * velocityOpacity,
              mouseMixer,
              vel: new THREE.Vector3(
                (Math.random() - 0.5) * 0.009,
                (Math.random() - 0.5) * 0.009,
                0
              ),
              size: 7 + Math.floor(Math.random() * 6),
              variant: shapeOffset + colorParity,
            });
          }

          currentPos = nextPos;
        }
      }

      headStartY = headStartY * 0.92 + cumulativeY * 0.08;
      headStartY = Math.min(headStartY, cumulativeY - 0.08);

      lineMaterial.uniforms.uTime.value = elapsed;
      lineMaterial.uniforms.uUVYheadStart.value = headStartY;
      lineMaterial.uniforms.uUVYheadLength.value = cumulativeY - headStartY;
      lineMaterial.uniforms.uCumulativeY.value = cumulativeY;

      decayParticles(dt);

      // Skip GPU redraws when idle so stationary pages incur zero render cost.
      const isActive = trailPoints.length >= 3 || sparkles.length > 0;
      if (!isActive && !hasRenderedContent) return;

      rebuildSparklesMesh();
      rebuildLineMesh();
      renderer.render(scene, camera);
      hasRenderedContent = isActive;
    };

    const handleMotionToggle = (e: MediaQueryListEvent) => {
      if (e.matches) {
        trailPoints = [];
        sparkles = [];
        rebuildSparklesMesh();
        rebuildLineMesh();
        renderer.clear();
        hasRenderedContent = false;
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("resize", resize);
    reducedMotionQuery.addEventListener("change", handleMotionToggle);

    clock.start();
    rafId = window.requestAnimationFrame(animate);

    return () => {
      destroyed = true;
      window.cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", resize);
      reducedMotionQuery.removeEventListener("change", handleMotionToggle);

      const lineObj = scene.getObjectByName("pixel-line") as
        | THREE.Mesh
        | undefined;
      if (lineObj) {
        lineObj.geometry.dispose();
        scene.remove(lineObj);
      }
      const sparksObj = scene.getObjectByName("pixel-sparks") as
        | THREE.Points
        | undefined;
      if (sparksObj) {
        sparksObj.geometry.dispose();
        scene.remove(sparksObj);
      }

      lineMaterial.dispose();
      sparklesMaterial.dispose();
      renderer.dispose();
    };
  }, [mode, lineSize, maxOpacity, sparklesCount]);

  if (mode === "specimen") {
    return (
      <div
        ref={containerRef}
        className={`relative h-56 w-full overflow-hidden border-2 border-[var(--border-default)] bg-[var(--surface-card)] shadow-[var(--shadow-interactive)] ${className}`}
      >
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
          <p className="font-mono text-xs font-bold tracking-wider text-[var(--ink-primary)] uppercase">
            MOVE POINTER OR HOLD CLICK INSIDE THIS BOX
          </p>
          <p className="mt-1 max-w-[46ch] font-sans text-xs text-[var(--ink-secondary)]">
            Wider alternating Canary Yellow and Sky Blue Bayer-dithered pixel
            ribbon + 2-color 1-bit pixel sparks. Hold click to invert phase.
          </p>
        </div>
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        />
      </div>
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-30 h-full w-full ${className}`}
    />
  );
}
