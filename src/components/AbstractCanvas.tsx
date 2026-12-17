"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { RefreshCw, Sparkles } from "lucide-react";

interface CompositionShape {
  type: "blob" | "arc" | "monolith" | "ribbon" | "dot";
  x: number;
  y: number;
  r: number;
  r2: number;
  angle: number;
  rotSpeed: number;
  color: string;
  alpha: number;
  strokeOnly?: boolean;
  lineWidth?: number;
  depth: number;
  points?: number[];
  phase: number;
}

interface KineticRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  color: string;
}

interface InkTrailPoint {
  x: number;
  y: number;
  life: number;
  radius: number;
}

function mulberry32(seed: number) {
  let a = seed;
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const PIGMENTS = {
  ultramarine: "#1B3BFA",
  vermilion: "#D9381E",
  ochre: "#DC9F24",
  sumi: "#141210",
  chalk: "#FAF7F1",
};

function generateComposition(seed: number): CompositionShape[] {
  const rand = mulberry32(seed * 9301 + 49297);
  const shapes: CompositionShape[] = [];

  // 1. 3 Breathing Rothko / Ellsworth Kelly Pigment Blobs
  const fieldColors = [PIGMENTS.ultramarine, PIGMENTS.vermilion, PIGMENTS.ochre];
  for (let i = 0; i < 3; i++) {
    const pts: number[] = [];
    for (let p = 0; p < 7; p++) {
      pts.push(0.75 + rand() * 0.44);
    }
    shapes.push({
      type: "blob",
      x: 0.24 + rand() * 0.52,
      y: 0.26 + rand() * 0.5,
      r: 0.2 + rand() * 0.14,
      r2: 0.17 + rand() * 0.14,
      angle: rand() * Math.PI * 2,
      rotSpeed: (rand() > 0.5 ? 1 : -1) * (0.0022 + rand() * 0.002),
      color: fieldColors[i],
      alpha: i === 0 ? 0.9 : i === 1 ? 0.85 : 0.8,
      depth: 16 + i * 10,
      points: pts,
      phase: rand() * Math.PI * 2,
    });
  }

  // 2. Sculptural Sumi Suprematist Monolith Bar
  shapes.push({
    type: "monolith",
    x: 0.34 + rand() * 0.34,
    y: 0.3 + rand() * 0.42,
    r: 0.3 + rand() * 0.22,
    r2: 0.024 + rand() * 0.022,
    angle: (rand() - 0.5) * 1.4,
    rotSpeed: (rand() - 0.5) * 0.0016,
    color: PIGMENTS.sumi,
    alpha: 0.92,
    depth: 30,
    phase: rand() * Math.PI * 2,
  });

  // 3. Orbiting Bauhaus / Calder Drafting Arcs
  for (let i = 0; i < 3; i++) {
    shapes.push({
      type: "arc",
      x: 0.48 + (rand() - 0.5) * 0.22,
      y: 0.5 + (rand() - 0.5) * 0.2,
      r: 0.2 + i * 0.11 + rand() * 0.04,
      r2: 1.0 + rand() * 2.4,
      angle: rand() * Math.PI * 2,
      rotSpeed: (i % 2 === 0 ? 1 : -1) * (0.004 + rand() * 0.0035),
      color: i === 2 ? PIGMENTS.vermilion : PIGMENTS.sumi,
      alpha: i === 2 ? 0.88 : 0.55,
      strokeOnly: true,
      lineWidth: i === 0 ? 1.6 : 1.1,
      depth: 18 + i * 7,
      phase: rand() * Math.PI * 2,
    });
  }

  // 4. Living Miró Calligraphic Ink Ribbon
  shapes.push({
    type: "ribbon",
    x: 0.12 + rand() * 0.12,
    y: 0.38 + rand() * 0.26,
    r: 0.66 + rand() * 0.16,
    r2: 0.24 + rand() * 0.16,
    angle: rand() * Math.PI,
    rotSpeed: 0.0025,
    color: PIGMENTS.sumi,
    alpha: 0.9,
    lineWidth: 2.3,
    depth: 34,
    phase: rand() * Math.PI * 2,
  });

  // 5. Kinetic Satellite Discs
  const dotColors = [
    PIGMENTS.sumi,
    PIGMENTS.chalk,
    PIGMENTS.vermilion,
    PIGMENTS.ultramarine,
    PIGMENTS.sumi,
  ];
  for (let i = 0; i < 5; i++) {
    shapes.push({
      type: "dot",
      x: 0.14 + rand() * 0.72,
      y: 0.18 + rand() * 0.66,
      r: 0.013 + rand() * 0.022,
      r2: 0,
      angle: rand() * Math.PI * 2,
      rotSpeed: (rand() - 0.5) * 0.006,
      color: dotColors[i % dotColors.length],
      alpha: 0.95,
      strokeOnly: i === 4,
      lineWidth: 1.6,
      depth: 40,
      phase: rand() * Math.PI * 2,
    });
  }

  return shapes;
}

function cloneShapes(shapes: CompositionShape[]): CompositionShape[] {
  return shapes.map((s) => ({
    ...s,
    points: s.points ? [...s.points] : undefined,
  }));
}

export function AbstractCanvas({
  className = "",
  initialSeed = 14,
  showControls = true,
}: {
  className?: string;
  initialSeed?: number;
  showControls?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [seed, setSeed] = useState(initialSeed);
  const pointerRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0, active: false });

  // Live interpolated shapes vs target shapes for silky-smooth morphing on remix!
  const currentShapesRef = useRef<CompositionShape[]>(
    cloneShapes(generateComposition(initialSeed))
  );
  const targetShapesRef = useRef<CompositionShape[]>(
    generateComposition(initialSeed)
  );
  const ripplesRef = useRef<KineticRipple[]>([]);
  const trailRef = useRef<InkTrailPoint[]>([]);
  const renderOnceRef = useRef<(() => void) | null>(null);

  const spawnRipple = useCallback((nx: number, ny: number) => {
    const colors = [PIGMENTS.ultramarine, PIGMENTS.vermilion, PIGMENTS.sumi];
    ripplesRef.current.push({
      x: nx,
      y: ny,
      radius: 0.02,
      maxRadius: 0.45,
      alpha: 0.75,
      color: colors[Math.floor(Math.random() * colors.length)],
    });
    if (ripplesRef.current.length > 8) {
      ripplesRef.current.shift();
    }
  }, []);

  const remix = useCallback(
    (clickNx = 0.5, clickNy = 0.5) => {
      spawnRipple(clickNx, clickNy);
      setSeed((prev) => {
        const next = ((prev * 7 + 13) % 97) + 1;
        targetShapesRef.current = generateComposition(next);
        if (renderOnceRef.current) {
          renderOnceRef.current();
        }
        return next;
      });
    },
    [spawnRipple]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    let time = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const drawMorphingBlob = (
      cx: number,
      cy: number,
      rx: number,
      ry: number,
      pts: number[],
      rot: number,
      phase: number,
      t: number
    ) => {
      const count = pts.length;
      const coords: { x: number; y: number }[] = [];
      for (let i = 0; i < count; i++) {
        const theta = rot + (i / count) * Math.PI * 2;
        // Organic breathing contour oscillation
        const breath = prefersReduced
          ? 0
          : Math.sin(t * 1.45 + phase + i * 1.15) * 0.085;
        const radMod = pts[i] + breath;
        coords.push({
          x: cx + Math.cos(theta) * rx * radMod,
          y: cy + Math.sin(theta) * ry * radMod,
        });
      }
      ctx.beginPath();
      for (let i = 0; i < count; i++) {
        const curr = coords[i];
        const next = coords[(i + 1) % count];
        const midX = (curr.x + next.x) / 2;
        const midY = (curr.y + next.y) / 2;
        if (i === 0) {
          const prev = coords[count - 1];
          ctx.moveTo((prev.x + curr.x) / 2, (prev.y + curr.y) / 2);
        }
        ctx.quadraticCurveTo(curr.x, curr.y, midX, midY);
      }
      ctx.closePath();
    };

    const render = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const minDim = Math.min(w, h);

      // Smooth pointer spring easing
      pointerRef.current.x +=
        (pointerRef.current.targetX - pointerRef.current.x) * 0.085;
      pointerRef.current.y +=
        (pointerRef.current.targetY - pointerRef.current.y) * 0.085;

      if (!prefersReduced) {
        time += 0.014;
      }

      // Smoothly morph current shapes toward target composition
      const current = currentShapesRef.current;
      const target = targetShapesRef.current;
      const lerpFactor = prefersReduced ? 1 : 0.075;

      for (let i = 0; i < current.length && i < target.length; i++) {
        const c = current[i];
        const tShape = target[i];
        c.x += (tShape.x - c.x) * lerpFactor;
        c.y += (tShape.y - c.y) * lerpFactor;
        c.r += (tShape.r - c.r) * lerpFactor;
        c.r2 += (tShape.r2 - c.r2) * lerpFactor;
        c.angle += (tShape.angle - c.angle) * lerpFactor;
        c.rotSpeed += (tShape.rotSpeed - c.rotSpeed) * lerpFactor;
        if (c.points && tShape.points) {
          for (let p = 0; p < c.points.length; p++) {
            c.points[p] += (tShape.points[p] - c.points[p]) * lerpFactor;
          }
        }
      }

      // Raw gesso paper ground
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#FAF7F1";
      ctx.fillRect(0, 0, w, h);

      // Subtle architectural museum drafting grid
      ctx.save();
      ctx.strokeStyle = "rgba(20, 18, 16, 0.05)";
      ctx.lineWidth = 1;
      const step = Math.max(36, Math.round(minDim / 9));
      for (let gx = step; gx < w; gx += step) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }
      for (let gy = step; gy < h; gy += step) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }
      ctx.restore();

      // Render kinetic shapes
      current.forEach((s, idx) => {
        const px = pointerRef.current.x * s.depth;
        const py = pointerRef.current.y * s.depth;
        const driftX = prefersReduced
          ? 0
          : Math.sin(time * 0.85 + s.phase + idx * 1.1) * 11;
        const driftY = prefersReduced
          ? 0
          : Math.cos(time * 0.72 + s.phase + idx * 0.9) * 11;

        const cx = s.x * w + px + driftX;
        const cy = s.y * h + py + driftY;
        const rot = s.angle + (prefersReduced ? 0 : time * s.rotSpeed * 42);

        ctx.save();
        ctx.globalAlpha = s.alpha;

        if (s.type === "blob" && s.points) {
          ctx.globalCompositeOperation = "multiply";
          drawMorphingBlob(
            cx,
            cy,
            s.r * minDim,
            s.r2 * minDim,
            s.points,
            rot,
            s.phase,
            time
          );
          ctx.fillStyle = s.color;
          ctx.fill();
        } else if (s.type === "monolith") {
          ctx.translate(cx, cy);
          ctx.rotate(rot);
          ctx.fillStyle = s.color;
          ctx.fillRect(
            (-s.r * minDim) / 2,
            (-s.r2 * minDim) / 2,
            s.r * minDim,
            s.r2 * minDim
          );
        } else if (s.type === "arc") {
          ctx.strokeStyle = s.color;
          ctx.lineWidth = s.lineWidth || 1.3;
          ctx.beginPath();
          ctx.arc(cx, cy, s.r * minDim, rot, rot + s.r2);
          ctx.stroke();
          // Orbiting kinetic bead at the leading tip of each Bauhaus arc
          const tipX = cx + Math.cos(rot + s.r2) * s.r * minDim;
          const tipY = cy + Math.sin(rot + s.r2) * s.r * minDim;
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.arc(tipX, tipY, 3, 0, Math.PI * 2);
          ctx.fill();
        } else if (s.type === "ribbon") {
          ctx.strokeStyle = s.color;
          ctx.lineWidth = s.lineWidth || 2.2;
          ctx.lineCap = "round";
          ctx.beginPath();
          const startX = cx;
          const startY = cy;
          const endX = cx + s.r * w * 0.75;
          const endY =
            cy +
            Math.sin(s.angle + (prefersReduced ? 0 : time * 0.4)) *
              s.r2 *
              h;
          const cp1x = startX + w * 0.24;
          const cp1y =
            startY - s.r2 * h * 0.85 + Math.sin(time * 1.3 + 1) * 18;
          const cp2x = startX + w * 0.48;
          const cp2y =
            startY + s.r2 * h * 0.85 + Math.cos(time * 1.15) * 18;
          ctx.moveTo(startX, startY);
          ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, endX, endY);
          ctx.stroke();
        } else if (s.type === "dot") {
          const pulse = prefersReduced
            ? 1
            : 1 + Math.sin(time * 1.8 + s.phase) * 0.16;
          ctx.beginPath();
          ctx.arc(cx, cy, s.r * minDim * pulse, 0, Math.PI * 2);
          if (s.strokeOnly) {
            ctx.strokeStyle = s.color;
            ctx.lineWidth = s.lineWidth || 1.5;
            ctx.stroke();
          } else {
            ctx.fillStyle = s.color;
            ctx.fill();
          }
        }

        ctx.restore();
      });

      // Render delicate cursor ink trail
      if (trailRef.current.length > 1) {
        ctx.save();
        for (let i = trailRef.current.length - 1; i >= 0; i--) {
          const pt = trailRef.current[i];
          pt.life -= 0.032;
          if (pt.life <= 0) {
            trailRef.current.splice(i, 1);
            continue;
          }
          ctx.beginPath();
          ctx.arc(pt.x * w, pt.y * h, pt.radius * pt.life, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(27, 59, 250, ${pt.life * 0.28})`;
          ctx.fill();
        }
        ctx.restore();
      }

      // Render kinetic click ripples
      if (ripplesRef.current.length > 0) {
        ctx.save();
        for (let i = ripplesRef.current.length - 1; i >= 0; i--) {
          const rp = ripplesRef.current[i];
          rp.radius += (rp.maxRadius - rp.radius) * 0.085;
          rp.alpha -= 0.022;
          if (rp.alpha <= 0.01) {
            ripplesRef.current.splice(i, 1);
            continue;
          }
          ctx.beginPath();
          ctx.arc(rp.x * w, rp.y * h, rp.radius * minDim, 0, Math.PI * 2);
          ctx.strokeStyle = rp.color;
          ctx.globalAlpha = rp.alpha;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
        ctx.restore();
      }

      // Printmaker registration crosshairs in corners
      ctx.save();
      ctx.strokeStyle = "rgba(20, 18, 16, 0.34)";
      ctx.lineWidth = 1;
      const marks = [
        [20, 52],
        [w - 20, 52],
        [20, h - 20],
        [w - 20, h - 20],
      ];
      marks.forEach(([mx, my]) => {
        ctx.beginPath();
        ctx.moveTo(mx - 5, my);
        ctx.lineTo(mx + 5, my);
        ctx.moveTo(mx, my - 5);
        ctx.lineTo(mx, my + 5);
        ctx.stroke();
      });
      ctx.restore();

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    renderOnceRef.current = prefersReduced ? render : null;
    render();

    return () => {
      renderOnceRef.current = null;
      window.removeEventListener("resize", resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const rx = (e.clientX - rect.left) / rect.width;
    const ry = (e.clientY - rect.top) / rect.height;
    pointerRef.current.targetX = (rx - 0.5) * 2;
    pointerRef.current.targetY = (ry - 0.5) * 2;
    pointerRef.current.active = true;

    trailRef.current.push({
      x: rx,
      y: ry,
      life: 1,
      radius: 4.5,
    });
    if (trailRef.current.length > 26) {
      trailRef.current.shift();
    }
  };

  const handlePointerLeave = () => {
    pointerRef.current.targetX = 0;
    pointerRef.current.targetY = 0;
    pointerRef.current.active = false;
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    remix(nx, ny);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative overflow-hidden border border-sumi/15 bg-gesso ${className}`}
    >
      <canvas
        ref={canvasRef}
        className="block h-full w-full cursor-crosshair"
        onClick={handleCanvasClick}
        aria-label={`Interactive kinetic abstract study number ${seed}. Move cursor to interact or click to morph into a new composition.`}
      />
      {showControls && (
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between border-b border-sumi/12 bg-gesso/92 px-3.5 py-2 backdrop-blur-sm">
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-graphite">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ultramarine opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-ultramarine" />
            </span>
            <span className="font-medium text-sumi">
              Study No. {String(seed).padStart(3, "0")}
            </span>
            <span className="hidden text-sumi/35 sm:inline">·</span>
            <span className="hidden items-center gap-1 sm:inline-flex">
              <Sparkles className="h-3 w-3 text-vermilion" />
              Live Kinetic Canvas
            </span>
          </div>
          <button
            type="button"
            onClick={() => remix(0.5, 0.5)}
            className="pointer-events-auto inline-flex items-center gap-1.5 border border-sumi/20 bg-canvas px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-sumi transition-all hover:border-ultramarine hover:bg-ultramarine hover:text-gesso active:scale-95 cursor-pointer"
          >
            <RefreshCw className="h-3 w-3" />
            <span>New Study</span>
          </button>
        </div>
      )}
    </div>
  );
}
