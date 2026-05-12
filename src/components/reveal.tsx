"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  variant?: "slide" | "fade" | "scale";
}

export function Reveal({ children, className, delay = 0, y = 32, variant = "slide" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const from: gsap.TweenVars = {};
    if (variant === "slide" || variant === "fade") {
      from.opacity = 0;
      if (variant === "slide") from.y = y;
    }
    if (variant === "scale") {
      from.opacity = 0;
      from.scale = 0.94;
    }

    gsap.fromTo(
      el,
      from,
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.9,
        delay,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          toggleActions: "play none none none",
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === el) st.kill();
      });
    };
  }, [delay, y, variant]);

  return (
    <div ref={ref} className={cn("opacity-0", className)} style={{ willChange: "transform, opacity" }}>
      {children}
    </div>
  );
}
