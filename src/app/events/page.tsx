"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { FireOrbs, EmberParticles } from "@/components/fire-orbs";
import { TiltCard } from "@/components/tilt-card";

const events = [
  {
    tag: "01", category: "CELEBRATION",
    title: "Birthday Parties",
    body: "Turn any birthday into the one everyone talks about for years. Live fire, incredible food, onion volcanoes, and crowd interaction that fits every age group.",
    details: ["10–300+ guests", "All ages welcome", "2–3 hour experience", "Custom cake moment"],
    color: "from-orange-950/60 to-red-950/35",
  },
  {
    tag: "02", category: "PROFESSIONAL",
    title: "Corporate Events",
    body: "Elevate team dinners, client entertainment, and corporate celebrations with a premium hibachi experience that breaks the ice and leaves a lasting impression.",
    details: ["Any company size", "Venue-flexible setup", "Dietary accommodations", "Formal or casual"],
    color: "from-amber-950/50 to-orange-950/25",
  },
  {
    tag: "03", category: "PRE-WEDDING",
    title: "Bachelorette / Bachelor",
    body: "Pre-wedding parties deserve more than a bar crawl. Live hibachi, flowing sake, and your crew laughing all night, we guarantee the party nobody wants to end.",
    details: ["Sake ceremony available", "Photo-worthy fire moments", "Group-friendly packages", "Night-of memories"],
    color: "from-red-950/60 to-orange-950/35",
  },
  {
    tag: "04", category: "FAMILY",
    title: "Family Gatherings",
    body: "Reunions, holidays, graduations, hibachi brings everyone to the same table. Kids love the fire tricks. Adults love the food. Grandparents love the show.",
    details: ["Kid-friendly entertainment", "Customizable proteins", "Large group capacity", "Any backyard"],
    color: "from-orange-950/40 to-amber-950/25",
  },
  {
    tag: "05", category: "ROMANTIC",
    title: "Date Nights & Anniversaries",
    body: "A private chef, candlelit setting, and live hibachi fire makes for an unmatched romantic evening. Perfect for intimate dinners or small anniversary celebrations.",
    details: ["Intimate 2-person packages", "Private setup", "Special occasion add-ons", "Champagne pairing available"],
    color: "from-red-950/50 to-orange-950/25",
  },
  {
    tag: "06", category: "CUSTOM",
    title: "Any Occasion",
    body: "Rooftop dinners, poolside parties, holiday celebrations, surprise events, venue takeovers, if you can dream it, we can grill it. No occasion is too unique.",
    details: ["Fully custom setup", "Any venue type", "Creative concepts welcome", "Event coordination available"],
    color: "from-amber-950/40 to-red-950/25",
  },
];

export default function EventsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 bg-dark-900" />
        <FireOrbs intensity="high" position="bottom" />
        <EmberParticles count={10} />
        <div className="grain-overlay" />
        <div className="vignette" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/40 to-transparent" />
        <div className="container-site relative z-10 pb-16 pt-36">
          <Reveal><p className="section-label">Events & Occasions</p></Reveal>
          <Reveal delay={0.06}>
            <h1 className="mt-5 font-display text-6xl md:text-8xl font-light leading-[0.95] tracking-tight max-w-4xl">
              Every gathering{" "}
              <span className="italic text-fire-gradient">deserves fire.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-7 font-body text-lg text-white/55 leading-relaxed max-w-xl">
              From intimate date nights to 300-person corporate events, we bring the same energy, quality, and showmanship to every single occasion.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Events grid */}
      <section className="py-28 border-t border-white/6 bg-dark-800">
        <div className="container-site">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {events.map((e, i) => (
              <Reveal key={e.tag} delay={i * 0.06}>
                <TiltCard intensity={5} className="h-full">
                  <div className={`relative overflow-hidden rounded-2xl border border-white/8 bg-gradient-to-br ${e.color} p-8 h-full flex flex-col gap-5 transition-all duration-300 hover:border-ember/25 hover:shadow-card-hover group`}>
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="font-body text-[9px] font-semibold tracking-[0.2em] text-ember/60 uppercase">{e.category}</span>
                        <span className="ml-3 font-body text-xs text-white/20">/ {e.tag}</span>
                      </div>
                      <ArrowRight className="h-4 w-4 text-white/15 group-hover:text-ember group-hover:translate-x-1 transition-all duration-300" />
                    </div>
                    <div className="flex-1">
                      <h2 className="font-display text-3xl font-medium leading-tight">{e.title}</h2>
                      <p className="mt-3 font-body text-sm text-white/50 leading-relaxed">{e.body}</p>
                    </div>
                    <div className="border-t border-white/8 pt-5 space-y-1.5">
                      {e.details.map((d) => (
                        <div key={d} className="flex items-center gap-2">
                          <div className="h-1 w-1 rounded-full bg-ember/50" />
                          <span className="font-body text-xs text-white/40">{d}</span>
                        </div>
                      ))}
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-ember/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 border-t border-white/6 bg-dark-900 relative overflow-hidden">
        <FireOrbs intensity="medium" position="center" className="opacity-35" />
        <div className="container-site relative z-10 text-center max-w-2xl mx-auto">
          <Reveal>
            <h2 className="font-display text-5xl md:text-6xl font-light leading-tight">
              Got an event in mind?{" "}
              <span className="italic text-fire-gradient">Let&apos;s plan it.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 font-body text-white/50">
              Tell us your vision, we&apos;ll build the perfect hibachi experience around it.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-8 flex gap-4 justify-center flex-wrap">
              <Link href="/booking" className="btn-primary">
                Start Planning <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/estimator" className="btn-ghost">
                Estimate Cost
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
