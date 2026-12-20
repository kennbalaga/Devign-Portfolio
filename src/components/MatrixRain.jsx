"use client";

import { useEffect, useRef } from "react";

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export default function MatrixRain({ isDark }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let cols = 0;
    let rows = 0;
    let chars = [];
    let rafId = 0;
    let lastTime = 0;
    let tick = 0;
    let isVisible = true;

    const fontSize = 10;
    const cellW = 12;
    const cellH = 14;
    const step = 3;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.ceil(width / cellW) + 1;
      rows = Math.ceil(height / cellH) + 1;
      const total = cols * rows;
      const next = new Array(total);
      for (let i = 0; i < total; i++) {
        next[i] = chars[i] !== undefined ? chars[i] : (Math.random() > 0.5 ? "1" : "0");
      }
      chars = next;
    };

    const draw = (time) => {
      rafId = requestAnimationFrame(draw);
      if (!isVisible) return;
      if (reduceMotion) {
        if (lastTime !== 0) return;
      } else if (time - lastTime < 40) {
        return;
      }
      lastTime = time || 1;
      tick += 0.018;

      ctx.fillStyle = isDark ? "#08111f" : "#f7f9fc";
      ctx.fillRect(0, 0, width, height);

      ctx.font = `${fontSize}px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace`;
      ctx.textBaseline = "top";
      ctx.textAlign = "left";

      const t = tick;
      const freq = 0.085;
      const freq2 = 0.055;

      const gCols = Math.ceil(cols / step) + 2;
      const gRows = Math.ceil(rows / step) + 2;
      const fieldMap = new Float32Array(gCols * gRows);

      for (let gy = 0; gy < gRows; gy++) {
        const cy = gy * step;
        for (let gx = 0; gx < gCols; gx++) {
          const cx = gx * step;
          const v1 =
            Math.sin(cx * freq + Math.sin(cy * freq2 + t * 0.85) * 1.6) +
            Math.cos(cy * freq * 0.9 - t * 0.65) * 0.9;
          const v2 =
            Math.sin((cx + cy) * 0.045 + t * 0.55) * 0.8 +
            Math.cos(cx * 0.06 - cy * 0.035 - t * 0.45) * 0.7;
          const raw = (v1 + v2) * 0.5;
          fieldMap[gy * gCols + gx] = smoothstep(0.05, 0.95, raw * 0.55 + 0.5);
        }
      }

      const sampleField = (x, y) => {
        const gx = x / step;
        const gy = y / step;
        const x0 = Math.floor(gx);
        const y0 = Math.floor(gy);
        const x1 = Math.min(x0 + 1, gCols - 1);
        const y1 = Math.min(y0 + 1, gRows - 1);
        const tx = gx - x0;
        const ty = gy - y0;
        const a = fieldMap[y0 * gCols + x0];
        const b = fieldMap[y0 * gCols + x1];
        const c = fieldMap[y1 * gCols + x0];
        const d = fieldMap[y1 * gCols + x1];
        return (a * (1 - tx) + b * tx) * (1 - ty) + (c * (1 - tx) + d * tx) * ty;
      };

      for (let y = 0; y < rows; y++) {
        const py = y * cellH;
        for (let x = 0; x < cols; x++) {
          const i = y * cols + x;
          const px = x * cellW;
          const field = sampleField(x, y);

          if (field < 0.08) continue;

          let alpha;
          let color;
          if (field > 0.78) {
            alpha = 0.35 + (field - 0.78) * 1.6;
            color = isDark
              ? `rgba(130, 183, 255, ${Math.min(alpha, 0.82)})`
              : `rgba(21, 91, 184, ${Math.min(alpha, 0.38)})`;
          } else if (field > 0.45) {
            alpha = 0.18 + (field - 0.45) * 0.55;
            color = isDark
              ? `rgba(87, 151, 231, ${Math.min(alpha, 0.55)})`
              : `rgba(42, 106, 190, ${Math.min(alpha, 0.25)})`;
          } else if (field > 0.2) {
            alpha = 0.06 + (field - 0.2) * 0.45;
            color = isDark
              ? `rgba(42, 106, 190, ${Math.min(alpha, 0.28)})`
              : `rgba(68, 127, 198, ${Math.min(alpha, 0.16)})`;
          } else {
            alpha = (field - 0.08) * 0.45;
            color = isDark
              ? `rgba(30, 71, 128, ${Math.min(alpha, 0.12)})`
              : `rgba(99, 145, 202, ${Math.min(alpha, 0.08)})`;
          }

          if (alpha < 0.02) continue;
          ctx.fillStyle = color;
          ctx.fillText(chars[i], px, py);
        }
      }

      if (reduceMotion) cancelAnimationFrame(rafId);
    };

    resize();
    rafId = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);

    let io;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(
        ([entry]) => { isVisible = entry.isIntersecting; },
        { threshold: 0.01 }
      );
      io.observe(parent);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      io?.disconnect();
    };
  }, [isDark]);

  return (
    <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div
        className="absolute inset-0"
        style={{
          background: isDark
            ? "radial-gradient(ellipse 72% 52% at 50% 50%, rgba(8,17,31,0.9) 0%, rgba(8,17,31,0.7) 52%, rgba(8,17,31,0) 100%)"
            : "radial-gradient(ellipse 72% 52% at 50% 50%, rgba(247,249,252,0.92) 0%, rgba(247,249,252,0.68) 52%, rgba(247,249,252,0) 100%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(to bottom, transparent 65%, ${isDark ? "#08111f" : "#f7f9fc"} 100%)`,
        }}
      />
    </div>
  );
}
