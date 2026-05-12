"use client";

import { cn } from "@/lib/utils";

interface FireOrbsProps {
  className?: string;
  intensity?: "low" | "medium" | "high";
  position?: "bottom" | "center" | "top";
}

export function FireOrbs({ className, intensity = "medium", position = "bottom" }: FireOrbsProps) {
  const baseOpacity = { low: 0.4, medium: 0.65, high: 0.9 }[intensity];

  const posY = { bottom: "75%", center: "55%", top: "35%" }[position];

  return (
    <div className={cn("absolute inset-0 overflow-hidden pointer-events-none", className)}>
      {/* Deep red base orb */}
      <div
        className="fire-orb animate-fire-pulse"
        style={{
          width: "60%",
          height: "50%",
          bottom: position === "bottom" ? "-20%" : position === "center" ? "20%" : "45%",
          left: "20%",
          background: `radial-gradient(ellipse at center, rgba(255,34,0,${baseOpacity}) 0%, rgba(255,69,0,${baseOpacity * 0.6}) 35%, transparent 70%)`,
        }}
      />
      {/* Orange mid orb */}
      <div
        className="fire-orb animate-fire-pulse-2"
        style={{
          width: "50%",
          height: "40%",
          bottom: position === "bottom" ? "-10%" : position === "center" ? "25%" : "50%",
          left: "25%",
          background: `radial-gradient(ellipse at center, rgba(255,107,26,${baseOpacity * 0.8}) 0%, rgba(255,107,26,${baseOpacity * 0.3}) 50%, transparent 75%)`,
          animationDelay: "0.8s",
        }}
      />
      {/* Amber top orb */}
      <div
        className="fire-orb animate-fire-pulse-3"
        style={{
          width: "35%",
          height: "30%",
          bottom: position === "bottom" ? "5%" : position === "center" ? "35%" : "60%",
          left: "32.5%",
          background: `radial-gradient(ellipse at center, rgba(255,165,0,${baseOpacity * 0.6}) 0%, rgba(255,165,0,${baseOpacity * 0.2}) 50%, transparent 75%)`,
          animationDelay: "1.6s",
        }}
      />
      {/* Side glow left */}
      <div
        className="fire-orb"
        style={{
          width: "30%",
          height: "35%",
          bottom: position === "bottom" ? "-5%" : "25%",
          left: "-5%",
          background: `radial-gradient(ellipse at center, rgba(255,69,0,${baseOpacity * 0.4}) 0%, transparent 70%)`,
          filter: "blur(60px)",
          animation: "fire-pulse 5s ease-in-out infinite",
          animationDelay: "0.5s",
        }}
      />
      {/* Side glow right */}
      <div
        className="fire-orb"
        style={{
          width: "30%",
          height: "35%",
          bottom: position === "bottom" ? "-5%" : "25%",
          right: "-5%",
          background: `radial-gradient(ellipse at center, rgba(255,69,0,${baseOpacity * 0.4}) 0%, transparent 70%)`,
          filter: "blur(60px)",
          animation: "fire-pulse 4.5s ease-in-out infinite",
          animationDelay: "1.2s",
        }}
      />
    </div>
  );
}

export function EmberParticles({ count = 16 }: { count?: number }) {
  const particles = Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${10 + (i * 73 + 17) % 80}%`,
    bottom: `${5 + (i * 37) % 25}%`,
    size: 2 + (i % 3),
    delay: (i * 0.4) % 4,
    duration: 2.5 + (i % 3) * 0.8,
    drift: ((i % 2 === 0 ? 1 : -1) * (10 + (i * 7) % 25)),
    color: i % 3 === 0 ? "#ffcc00" : i % 3 === 1 ? "#ffa500" : "#ff6b1a",
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: p.left,
            bottom: p.bottom,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
            "--x-drift": `${p.drift}px`,
            animation: `ember-float ${p.duration}s ease-out ${p.delay}s infinite`,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
