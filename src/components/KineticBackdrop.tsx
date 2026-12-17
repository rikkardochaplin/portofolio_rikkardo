"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

export function KineticBackdrop() {
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 45, damping: 24 });
  const springY = useSpring(mouseY, { stiffness: 45, damping: 24 });

  const slowX = useSpring(mouseX, { stiffness: 25, damping: 28 });
  const slowY = useSpring(mouseY, { stiffness: 25, damping: 28 });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || reduced) return;
    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 44;
      const ny = (e.clientY / window.innerHeight - 0.5) * 44;
      mouseX.set(nx);
      mouseY.set(ny);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [mouseX, mouseY, mounted, reduced]);

  if (!mounted || reduced) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Large Calder Orbiting Ring (Top-Left) */}
      <motion.svg
        style={{ x: slowX, y: slowY }}
        animate={{ rotate: 360 }}
        transition={{ duration: 68, repeat: Infinity, ease: "linear" }}
        className="absolute -top-36 -left-36 h-[460px] w-[460px] opacity-40"
        viewBox="0 0 400 400"
        fill="none"
      >
        <circle
          cx="200"
          cy="200"
          r="172"
          stroke="#141210"
          strokeWidth="0.9"
          strokeDasharray="6 10"
          strokeOpacity="0.22"
        />
        <circle cx="372" cy="200" r="6" fill="#D9381E" />
        <circle cx="28" cy="200" r="3.5" fill="#1B3BFA" />
      </motion.svg>

      {/* Breathing Ultramarine & Ochre Kinetic Sculpture (Right-Bottom) */}
      <motion.svg
        style={{ x: springX, y: springY }}
        animate={{ y: [0, -14, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[4%] bottom-[16%] h-64 w-64 opacity-50"
        viewBox="0 0 260 260"
        fill="none"
      >
        <path
          d="M40 130 A90 90 0 0 1 220 130"
          stroke="#1B3BFA"
          strokeWidth="1.2"
          strokeOpacity="0.28"
        />
        <circle
          cx="188"
          cy="72"
          r="12"
          fill="#DC9F24"
          fillOpacity="0.35"
        />
        <line
          x1="46"
          y1="200"
          x2="218"
          y2="60"
          stroke="#141210"
          strokeWidth="0.9"
          strokeOpacity="0.16"
        />
      </motion.svg>

      {/* Subtle Floating Vermilion Geometric Wire (Mid-Top) */}
      <motion.div
        animate={{ y: [0, 12, 0], x: [0, -8, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-24 left-[44%] hidden h-3 w-3 rotate-45 border border-vermilion/55 lg:block"
      />
    </div>
  );
}
