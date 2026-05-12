"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
  glowColor?: string;
}

export function TiltCard({
  children,
  className,
  intensity = 8,
  glowColor = "rgba(255,107,26,0.15)",
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { stiffness: 300, damping: 30 };
  const rotateX = useSpring(useTransform(y, [-1, 1], [intensity, -intensity]), springConfig);
  const rotateY = useSpring(useTransform(x, [-1, 1], [-intensity, intensity]), springConfig);
  const glow = useSpring(0, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(px * 2);
    y.set(py * 2);
    glow.set(1);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    glow.set(0);
  };

  const glowOpacity = useTransform(glow, [0, 1], [0, 1]);
  const glowX = useTransform(x, [-1, 1], ["20%", "80%"]);
  const glowY = useTransform(y, [-1, 1], ["20%", "80%"]);

  return (
    <motion.div
      ref={ref}
      className={cn("relative", className)}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Dynamic highlight */}
      <motion.div
        className="absolute inset-0 rounded-[inherit] pointer-events-none"
        style={{
          opacity: glowOpacity,
          background: `radial-gradient(circle at ${glowX.get()} ${glowY.get()}, ${glowColor}, transparent 60%)`,
        }}
      />
      {children}
    </motion.div>
  );
}
