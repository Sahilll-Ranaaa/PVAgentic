"use client";

import { useEffect, useRef } from "react";

/**
 * Volumetric 3D stippled particle-ribbon wave rendered on a pure black canvas.
 * Inspired by Accenture's flowing sculptural particle ribbons, themed in PVAdvisory
 * maroon (#8A2332), warm crimson-rose highlights, and soft silver-white crests,
 * with smooth pointer influence and interactive click wave ripples.
 */
export function HeroAmbientCanvas({ externalRipple }) {
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5, active: false });
  const ripplesRef = useRef([]);

  useEffect(() => {
    if (!externalRipple || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    ripplesRef.current.push({
      x: externalRipple.x - rect.left,
      y: externalRipple.y - rect.top,
      radius: 12,
      maxRadius: Math.max(rect.width, rect.height) * 0.65,
      strength: 1,
    });
  }, [externalRipple]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let rafId = null;
    let time = 0;

    // Pre-generate deterministic ribbon particle sheets (3 undulating 3D silk ribbons)
    const ribbonConfigs = [
      {
        cols: 84,
        rows: 13,
        yOffset: 0.04,
        xSpread: 1.08,
        ampY: 0.25,
        ampZ: 190,
        twist: 2.35,
        freq: 2.6,
        speed: 0.42,
        phase: 0.2,
        hueMode: "maroon-bright",
      },
      {
        cols: 74,
        rows: 11,
        yOffset: -0.08,
        xSpread: 0.96,
        ampY: 0.29,
        ampZ: 220,
        twist: 3.1,
        freq: 2.1,
        speed: -0.34,
        phase: 2.1,
        hueMode: "silver-maroon",
      },
      {
        cols: 62,
        rows: 9,
        yOffset: 0.16,
        xSpread: 0.88,
        ampY: 0.2,
        ampZ: 160,
        twist: 1.85,
        freq: 3.0,
        speed: 0.28,
        phase: 4.0,
        hueMode: "deep-maroon",
      },
    ];

    // Precompute deterministic jitter per lattice point for organic dust stippling
    const ribbons = ribbonConfigs.map((cfg, rIdx) => {
      const points = [];
      for (let c = 0; c < cfg.cols; c++) {
        const u = c / (cfg.cols - 1);
        for (let r = 0; r < cfg.rows; r++) {
          const v = r / (cfg.rows - 1) - 0.5;
          // Deterministic pseudo-random offsets (no hydration issues)
          const seed = (rIdx + 1) * 997 + c * 31 + r * 17;
          const j1 = Math.sin(seed * 12.9898) * 43758.5453;
          const j2 = Math.sin((seed + 53) * 78.233) * 43758.5453;
          const jitterU = (j1 - Math.floor(j1) - 0.5) * 0.012;
          const jitterV = (j2 - Math.floor(j2) - 0.5) * 0.14;
          const sparkle = (j1 - Math.floor(j1));
          points.push({
            u: u + jitterU,
            v: v + jitterV,
            sparkle,
          });
        }
      }
      return { cfg, points };
    });

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const onPointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        pointerRef.current.targetX = (e.clientX - rect.left) / Math.max(1, rect.width);
        pointerRef.current.targetY = (e.clientY - rect.top) / Math.max(1, rect.height);
        pointerRef.current.active = true;
      } else {
        pointerRef.current.active = false;
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (!prefersReducedMotion) {
        time += 0.012;
      }

      // Smoothly interpolate pointer tilt
      const ptr = pointerRef.current;
      const tgtX = ptr.active ? ptr.targetX : 0.5;
      const tgtY = ptr.active ? ptr.targetY : 0.5;
      ptr.x += (tgtX - ptr.x) * 0.05;
      ptr.y += (tgtY - ptr.y) * 0.05;

      const tiltX = (ptr.x - 0.5) * 0.28;
      const tiltY = (ptr.y - 0.5) * 0.22;

      // Subtle warm maroon core glow behind the flowing ribbons
      const glowX = width * (0.52 + (ptr.x - 0.5) * 0.14);
      const glowY = height * (0.48 + (ptr.y - 0.5) * 0.12);
      const bgGlow = ctx.createRadialGradient(
        glowX,
        glowY,
        0,
        glowX,
        glowY,
        Math.max(width, height) * 0.48
      );
      bgGlow.addColorStop(0, "rgba(138, 35, 50, 0.22)");
      bgGlow.addColorStop(0.45, "rgba(138, 35, 50, 0.07)");
      bgGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = bgGlow;
      ctx.fillRect(0, 0, width, height);

      // Update active click ripples
      const ripples = ripplesRef.current;
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.radius += (rp.maxRadius - rp.radius) * 0.042 + 4.2;
        rp.strength *= 0.964;
        if (rp.strength < 0.02 || rp.radius >= rp.maxRadius) {
          ripples.splice(i, 1);
        }
      }

      const cx = width * 0.5;
      const cy = height * 0.52;
      const fov = 680;
      const ribbonHalfWidth = Math.min(width, height) * 0.22;

      // Render each 3D stippled silk ribbon
      for (let rIdx = 0; rIdx < ribbons.length; rIdx++) {
        const { cfg, points } = ribbons[rIdx];
        const t = time * cfg.speed + cfg.phase;

        for (let i = 0; i < points.length; i++) {
          const p = points[i];
          const u = p.u;
          const v = p.v;

          // Sculptural 3D spine path sweeping diagonally & arching gently
          const arch = Math.sin(u * Math.PI);
          const xBase = (u - 0.5) * width * cfg.xSpread;
          const spineY =
            (cfg.yOffset - arch * 0.22) * height +
            Math.sin(u * Math.PI * cfg.freq + t) * height * cfg.ampY +
            Math.cos(u * Math.PI * 1.4 - t * 0.65) * height * 0.09;
          const spineZ =
            Math.cos(u * Math.PI * (cfg.freq * 0.85) + t * 0.9) * cfg.ampZ +
            Math.sin(u * Math.PI * 2.1 - t * 0.5) * 90;

          // Ribbon cross-section twist in Y/Z plane (creates sculptural 3D folds)
          const twistAngle = u * Math.PI * cfg.twist + t * 0.75;
          const localWidth = ribbonHalfWidth * (0.45 + arch * 0.75);
          const offsetY = Math.cos(twistAngle) * v * localWidth;
          const offsetZ = Math.sin(twistAngle) * v * localWidth;
          const offsetX = Math.sin(twistAngle * 0.6) * v * localWidth * 0.35;

          let wx = xBase + offsetX;
          let wy = spineY + offsetY;
          let wz = spineZ + offsetZ;

          // Apply subtle camera tilt from pointer
          const rx = wx * Math.cos(tiltX) - wz * Math.sin(tiltX);
          const rz1 = wx * Math.sin(tiltX) + wz * Math.cos(tiltX);
          const ry = wy * Math.cos(tiltY) - rz1 * Math.sin(tiltY);
          const rz = wy * Math.sin(tiltY) + rz1 * Math.cos(tiltY);

          const depth = fov + rz + 240;
          if (depth <= 60) continue;

          const scale = fov / depth;
          let sx = cx + rx * scale;
          let sy = cy + ry * scale;

          // Click wave displacement & brightness shimmer
          let rippleBoost = 0;
          for (let k = 0; k < ripples.length; k++) {
            const rp = ripples[k];
            const dx = sx - rp.x;
            const dy = sy - rp.y;
            const dist = Math.sqrt(dx * dx + dy * dy) || 1;
            const band = Math.abs(dist - rp.radius);
            if (band < 72) {
              const force = (1 - band / 72) * rp.strength;
              sx += (dx / dist) * force * 16;
              sy += (dy / dist) * force * 16;
              rippleBoost = Math.max(rippleBoost, force);
            }
          }

          // Edge fade along ribbon ends & depth fade
          const edgeFade = Math.sin(Math.min(1, Math.max(0, u)) * Math.PI);
          const depthNorm = Math.min(1, Math.max(0, (scale - 0.5) / 0.7));
          const crest = Math.abs(Math.sin(twistAngle));
          const alpha =
            Math.min(
              0.92,
              (0.08 + depthNorm * 0.38 + crest * 0.14) * edgeFade +
                rippleBoost * 0.55
            );

          if (alpha < 0.03) continue;

          const dotSize = Math.max(1.0, (1.1 + depthNorm * 1.15) * (0.85 + p.sparkle * 0.4) + rippleBoost * 1.1);

          // Color grading: crisp silver-white crests, rich PV maroon #8A2332 & muted rose folds
          if (rippleBoost > 0.25 || (p.sparkle > 0.84 && depthNorm > 0.45)) {
            ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.92})`;
          } else if (cfg.hueMode === "silver-maroon" && p.sparkle > 0.55) {
            ctx.fillStyle = `rgba(226, 214, 218, ${alpha * 0.78})`;
          } else if (cfg.hueMode === "maroon-bright" && crest > 0.55) {
            ctx.fillStyle = `rgba(184, 52, 74, ${alpha * 0.95})`;
          } else {
            ctx.fillStyle = `rgba(138, 35, 50, ${Math.min(0.95, alpha * 1.15)})`;
          }

          ctx.fillRect(sx, sy, dotSize, dotSize);
        }
      }

      // Soft expanding pulse ring on click for crisp tactile confirmation
      for (let k = 0; k < ripples.length; k++) {
        const rp = ripples[k];
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(138, 35, 50, ${rp.strength * 0.38})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
      aria-hidden="true"
    />
  );
}
