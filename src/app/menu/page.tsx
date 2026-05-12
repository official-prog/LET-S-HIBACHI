"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { FireOrbs } from "@/components/fire-orbs";
import { TiltCard } from "@/components/tilt-card";

const proteins = [
  { name: "NY Strip Steak", desc: "USDA choice cut, seasoned with our hibachi blend", category: "STANDARD", emoji: "🥩" },
  { name: "Chicken", desc: "All-natural chicken breast, teriyaki-glazed on the grill", category: "STANDARD", emoji: "🍗" },
  { name: "Shrimp", desc: "Jumbo shrimp, garlic butter, seasoned to perfection", category: "STANDARD", emoji: "🍤" },
  { name: "Scallops", desc: "Dry-packed sea scallops, seared golden-crisp", category: "STANDARD", emoji: "🐚" },
  { name: "Salmon", desc: "Fresh Atlantic salmon, skin-on, flame-kissed", category: "STANDARD", emoji: "🐟" },
  { name: "Tofu", desc: "Firm tofu, marinated and grilled, vegetarian-friendly", category: "STANDARD", emoji: "🟡" },
  { name: "Filet Mignon", desc: "Center-cut tenderloin, the premium upgrade", category: "UPGRADE +$5", emoji: "🥩" },
  { name: "Lobster Tail", desc: "Cold-water Atlantic, butter-basted live on the grill", category: "UPGRADE +$10", emoji: "🦞" },
];

const addOns = [
  { name: "Garlic Noodles", price: "+$5/person", desc: "Tossed in house garlic butter sauce" },
  { name: "Third Protein (Standard)", price: "+$10/person", desc: "Add a third standard protein selection" },
  { name: "Third Protein (Filet Mignon)", price: "+$15/person", desc: "Upgrade your third selection to filet" },
  { name: "Third Protein (Lobster)", price: "+$20/person", desc: "Upgrade your third selection to lobster" },
];

const included = [
  "2 protein selections per guest (choose from 6 standard options)",
  "Hibachi fried rice, wok-tossed with egg, soy butter & sesame",
  "Cooked fresh vegetables, zucchini, mushrooms, onions, bean sprouts",
  "Fresh side salad with house ginger dressing",
  "Signature Yum Yum sauce (house-made)",
  "Ginger dipping sauce",
  "Sake for guests 21+ (included in base price)",
  "Miso soup (optional, available upon request)",
];

const dietary = [
  "Vegetarian", "Vegan", "Gluten-Free", "Dairy-Free",
  "Keto", "Halal", "Kosher", "Allergy-Friendly",
];

export default function MenuPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[55vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 bg-dark-900" />
        <FireOrbs intensity="medium" position="bottom" />
        <div className="grain-overlay" />
        <div className="vignette" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/50 to-transparent" />
        <div className="container-site relative z-10 pb-16 pt-36">
          <Reveal><p className="section-label">Menu & Pricing</p></Reveal>
          <Reveal delay={0.06}>
            <h1 className="mt-5 font-display text-6xl md:text-8xl font-light leading-[0.95] tracking-tight max-w-4xl">
              Premium proteins.{" "}
              <span className="italic text-fire-gradient">Live on the grill.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-7 font-body text-lg text-white/55 leading-relaxed max-w-xl">
              Every item is market-fresh, hand-selected, and cooked to order right in front of you. Choose 2 proteins per guest from our standard menu, or upgrade to premium cuts.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Proteins */}
      <section className="py-28 border-t border-white/6 bg-dark-800">
        <div className="container-site">
          <Reveal>
            <p className="section-label">Select Your Proteins</p>
            <h2 className="mt-4 font-display text-5xl font-light leading-tight">
              2 selections per guest.{" "}
              <span className="italic text-fire-gradient">Mix and match.</span>
            </h2>
            <p className="mt-3 font-body text-sm text-white/40">Standard options included · Premium upgrades available</p>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {proteins.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.06}>
                <TiltCard className="h-full">
                  <div className={`card-dark rounded-2xl p-6 h-full flex flex-col gap-4 hover:shadow-card-hover transition-all duration-300 group ${p.category.includes("UPGRADE") ? "hover:border-fire-amber/30" : "hover:border-ember/25"}`}>
                    <div className="flex items-start justify-between">
                      <span className={`font-body text-[9px] font-semibold tracking-[0.18em] uppercase px-2 py-0.5 rounded-full border ${
                        p.category.includes("UPGRADE")
                          ? "text-fire-amber/80 border-fire-amber/25 bg-fire-amber/10"
                          : "text-ember/70 border-ember/20 bg-ember/8"
                      }`}>
                        {p.category}
                      </span>
                      <span className="text-3xl">{p.emoji}</span>
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-medium">{p.name}</h3>
                      <p className="mt-1.5 font-body text-sm text-white/45 leading-relaxed">{p.desc}</p>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3} className="mt-6">
            <div className="rounded-2xl border border-white/8 bg-dark-700 p-5 text-center">
              <p className="font-body text-sm text-white/50">
                <span className="text-white/80">Important:</span> Outside proteins cannot be brought to events due to insurance and food safety requirements.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-28 border-t border-white/6 bg-dark-900 relative overflow-hidden">
        <FireOrbs intensity="low" position="center" className="opacity-25" />
        <div className="container-site relative z-10">
          <div className="grid gap-12 md:grid-cols-2 items-start">
            <Reveal>
              <p className="section-label">What&apos;s Included</p>
              <h2 className="mt-4 font-display text-5xl font-light leading-tight">
                Every course,{" "}
                <span className="italic text-fire-gradient">covered.</span>
              </h2>
              <p className="mt-5 font-body text-white/50 leading-relaxed">
                Your per-person rate includes all of the following, no hidden costs, no nickel-and-diming.
              </p>
              <div className="mt-8 flex gap-4 flex-wrap">
                <Link href="/booking" className="btn-primary">
                  Book Now <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/estimator" className="btn-ghost">
                  Estimate Cost
                </Link>
              </div>
            </Reveal>

            <div className="space-y-3">
              {included.map((item, i) => (
                <Reveal key={item} delay={i * 0.05}>
                  <div className="flex items-start gap-3 card-dark rounded-xl p-4 hover:border-ember/20 transition-colors">
                    <CheckCircle2 className="h-4 w-4 text-ember shrink-0 mt-0.5" />
                    <p className="font-body text-sm text-white/70 leading-relaxed">{item}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="py-28 border-t border-white/6 bg-dark-800">
        <div className="container-site">
          <Reveal>
            <p className="section-label">Optional Add-Ons</p>
            <h2 className="mt-4 font-display text-5xl font-light leading-tight max-w-xl">
              Upgrade your{" "}
              <span className="italic text-fire-gradient">experience.</span>
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {addOns.map((a, i) => (
              <Reveal key={a.name} delay={i * 0.08}>
                <div className="card-dark rounded-2xl p-6 flex items-start justify-between gap-4 hover:border-ember/25 hover:shadow-card-hover transition-all duration-300">
                  <div>
                    <h3 className="font-display text-xl font-medium">{a.name}</h3>
                    <p className="mt-1 font-body text-sm text-white/45">{a.desc}</p>
                  </div>
                  <div className="shrink-0 font-body text-sm font-semibold text-ember border border-ember/30 bg-ember/8 rounded-full px-3 py-1 whitespace-nowrap">
                    {a.price}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Dietary */}
      <section className="py-24 border-t border-white/6 bg-dark-900">
        <div className="container-site max-w-3xl mx-auto text-center">
          <Reveal>
            <p className="section-label">Dietary Accommodations</p>
            <h2 className="mt-4 font-display text-4xl font-light leading-tight">
              We accommodate <span className="italic text-fire-gradient">every guest.</span>
            </h2>
            <p className="mt-5 font-body text-white/50 leading-relaxed">
              Let us know about dietary needs at booking. Our chefs implement allergen-aware cooking and cross-contamination prevention.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {dietary.map((d) => (
                <span key={d} className="font-body text-sm text-white/60 border border-white/10 rounded-full px-4 py-1.5 hover:border-ember/30 hover:text-white transition-colors">
                  {d}
                </span>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <Link href="/booking" className="btn-primary mt-10 inline-flex">
              Build Your Menu <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
