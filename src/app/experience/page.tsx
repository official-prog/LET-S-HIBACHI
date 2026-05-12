"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, ChefHat, Zap, Clock, Shield } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { FireOrbs, EmberParticles } from "@/components/fire-orbs";
import { TiltCard } from "@/components/tilt-card";

const moments = [
  { n: "01", title: "The Grand Arrival", desc: "Your chef arrives with full equipment, setting up the teppanyaki grill while your guests mingle. The anticipation builds from the first moment." },
  { n: "02", title: "Fire & Performance", desc: "Onion volcanoes erupt. Shrimp fly through the air. Sake shots are poured. This isn't just cooking, it's a show." },
  { n: "03", title: "Course by Course", desc: "From fresh-tossed fried rice and crisp vegetables to perfectly seared proteins, every course arrives cooked live at your table." },
  { n: "04", title: "Memories Made", desc: "Your guests leave full, entertained, and already planning the next event. Our chef stays until the final course is served." },
];

const highlights = [
  { Icon: ChefHat, title: "Certified Hibachi Chefs", body: "Every chef is trained in authentic teppanyaki technique with years of live performance experience." },
  { Icon: Zap, title: "Live Fire Tricks", body: "Onion volcanoes, flaming shrimp tosses, and synchronized spatula performances that wow every crowd." },
  { Icon: Clock, title: "2-3 Hour Experience", body: "A full dining experience from setup to final course, not a rushed catered meal." },
  { Icon: Shield, title: "Fully Insured & Safe", body: "All events are fully insured. Our chefs handle fire safely every time, rain or shine." },
];

export default function ExperiencePage() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);

  return (
    <>
      {/* Hero */}
      <section ref={heroRef} className="relative min-h-[70vh] flex items-end overflow-hidden">
        <motion.div className="absolute inset-0" style={{ y: bgY }}>
          <div className="absolute inset-0 bg-dark-900" />
          <FireOrbs intensity="high" position="bottom" />
          <EmberParticles count={14} />
        </motion.div>
        <div className="grain-overlay" />
        <div className="vignette" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-transparent to-transparent" />

        <div className="container-site relative z-10 pb-16 pt-36">
          <Reveal>
            <p className="section-label">The Experience</p>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="mt-5 font-display text-6xl md:text-8xl font-light leading-[0.95] tracking-tight max-w-4xl">
              Not just dinner.{" "}
              <span className="italic text-fire-gradient">A performance.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-7 font-body text-lg text-white/55 leading-relaxed max-w-2xl">
              From the moment your chef arrives to the final course, every minute of a Let&apos;s Hibachi experience is designed to entertain, delight, and create memories that last.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-28 border-t border-white/6 bg-dark-800">
        <div className="container-site">
          <Reveal>
            <p className="section-label">The Journey</p>
            <h2 className="mt-4 font-display text-5xl font-light leading-tight max-w-xl">
              From first flame to final course.
            </h2>
          </Reveal>

          <div className="mt-16 grid gap-0 md:grid-cols-2">
            {moments.map((m, i) => (
              <Reveal key={m.n} delay={i * 0.08}>
                <div className={`p-10 border border-white/6 hover:border-ember/20 transition-colors duration-300 group ${
                  i === 0 ? "rounded-tl-2xl" : i === 1 ? "rounded-tr-2xl md:border-l-0" : i === 2 ? "rounded-bl-2xl border-t-0" : "rounded-br-2xl border-t-0 md:border-l-0"
                }`}>
                  <span className="font-heading text-4xl text-ember/30">{m.n}</span>
                  <h3 className="mt-4 font-display text-3xl font-medium">{m.title}</h3>
                  <p className="mt-3 font-body text-sm text-white/50 leading-relaxed">{m.desc}</p>
                  <div className="mt-6 h-px w-0 bg-ember/40 transition-all duration-500 group-hover:w-20" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-28 border-t border-white/6 bg-dark-900 relative overflow-hidden">
        <FireOrbs intensity="low" position="center" className="opacity-30" />
        <div className="container-site relative z-10">
          <Reveal>
            <p className="section-label">What sets us apart</p>
            <h2 className="mt-4 font-display text-5xl font-light leading-tight max-w-xl">
              Details that make the <span className="italic text-fire-gradient">difference.</span>
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((h, i) => (
              <Reveal key={h.title} delay={i * 0.07}>
                <TiltCard className="h-full">
                  <div className="card-dark rounded-2xl p-7 h-full flex flex-col gap-4 hover:shadow-card-hover transition-all duration-300">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-ember/10 border border-ember/20 text-ember">
                      <h.Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-xl font-medium">{h.title}</h3>
                    <p className="font-body text-sm text-white/50 leading-relaxed">{h.body}</p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 border-t border-white/6 bg-dark-800 text-center">
        <div className="container-site max-w-2xl mx-auto">
          <Reveal>
            <h2 className="font-display text-5xl md:text-6xl font-light leading-tight">
              Experience it <span className="italic text-fire-gradient">yourself.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 font-body text-white/50">
              No restaurant can offer what we do. Book your private hibachi event today.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <Link href="/booking" className="btn-primary mt-8 inline-flex">
              Book Your Event <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
