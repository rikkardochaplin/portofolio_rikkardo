"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

export function AtelierCursor() {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [onCanvas, setOnCanvas] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const ringX = useSpring(cursorX, { stiffness: 260, damping: 28, mass: 0.5 });
  const ringY = useSpring(cursorY, { stiffness: 260, damping: 28, mass: 0.5 });

  useEffect(() => {
    if (reduced) return;
    if (typeof window === "undefined") return;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    const onMove = (e: PointerEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;
      const isCanvas = target.tagName === "CANVAS";
      setOnCanvas(isCanvas);
      const isInteractive = Boolean(
        target.closest("a, button, input, textarea, [role='tab']")
      );
      setHovering(isInteractive);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [cursorX, cursorY, reduced]);

  if (reduced || !visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: ringX,
        y: ringY,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{
        width: onCanvas ? 44 : hovering ? 38 : 20,
        height: onCanvas ? 44 : hovering ? 38 : 20,
        borderColor: onCanvas
          ? "rgba(27, 59, 250, 0.85)"
          : hovering
          ? "rgba(217, 56, 30, 0.85)"
          : "rgba(20, 18, 16, 0.45)",
        backgroundColor: onCanvas
          ? "rgba(27, 59, 250, 0.08)"
          : hovering
          ? "rgba(217, 56, 30, 0.08)"
          : "rgba(20, 18, 16, 0)",
      }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="pointer-events-none fixed top-0 left-0 z-[80] hidden rounded-full border-[1.25px] lg:block"
    />
  );
}
