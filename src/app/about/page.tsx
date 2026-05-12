"use client";

import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { FireOrbs, EmberParticles } from "@/components/fire-orbs";
import { TiltCard } from "@/components/tilt-card";

const milestones = [
  { year: "2017", title: "Founded", body: "Let's Hibachi started as one chef with a portable grill and a vision, to bring the magic of hibachi to every backyard in America." },
  { year: "2019", title: "10 Cities", body: "Rapid growth fueled by word-of-mouth and viral social media moments. Expanded to 10 markets across the South and West." },
  { year: "2021", title: "10,000 Events", body: "Reached our first major milestone, 10,000 private parties served. Five-star reviews piled up on Google and Yelp." },
  { year: "2023", title: "30+ Cities", body: "Became the nation's leading at-home hibachi service, now operating in over 30 cities across all four U.S. regions." },
  { year: "Today", title: "50,000+ Parties", body: "The movement keeps growing. 50,000+ events, 5,000+ five-star reviews, and the #1 rated private hibachi company in America." },
];

const values = [
  { n: "01", title: "Entertainment First", body: "We're not just a catering company. We're a live performance with incredible food. Every event is a show." },
  { n: "02", title: "Premium Always", body: "From the proteins we source to the chefs we hire, we never compromise on quality. Premium is the standard, not the upgrade." },
  { n: "03", title: "Stress-Free for You", body: "You should be a guest at your own party. We handle everything so you don't have to think about a single thing." },
  { n: "04", title: "Community Driven", body: "We started from the ground up, city by city, customer by customer. Every review and referral has built what we are today." },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[65vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 bg-dark-900" />
        <FireOrbs intensity="high" position="bottom" />
        <EmberParticles count={12} />
        <div className="grain-overlay" />
        <div className="vignette" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/30 to-transparent" />
        <div className="container-site relative z-10 pb-16 pt-36">
          <Reveal><p className="section-label">About Us</p></Reveal>
          <Reveal delay={0.06}>
            <h1 className="mt-5 font-display text-6xl md:text-8xl font-light leading-[0.95] tracking-tight max-w-4xl">
              We started with{" "}
              <br />
              <span className="italic text-fire-gradient">one chef. One grill.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-7 font-body text-lg text-white/55 leading-relaxed max-w-2xl">
              In 2017, Let&apos;s Hibachi began as a single portable grill and a simple idea: bring the magic of teppanyaki dining to people who couldn&apos;t get enough of it. Today, we&apos;re the #1 at-home hibachi company in America, and we&apos;re still just getting started.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Mission + Tagline */}
      <section className="py-24 border-t border-white/6 bg-dark-800">
        <div className="container-site">
          <div className="grid gap-12 md:grid-cols-2 items-center">
            <Reveal>
              <p className="section-label">Our Mission</p>
              <h2 className="mt-5 font-display text-5xl font-light leading-tight">
                Bring the magic of hibachi to{" "}
                <span className="italic text-fire-gradient">every backyard, rooftop, and celebration in America.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="space-y-6">
                <div className="rounded-2xl border border-ember/20 bg-ember/5 p-8 text-center">
                  <p className="font-heading text-5xl tracking-wide text-ember">More Sake,</p>
                  <p className="font-heading text-5xl tracking-wide text-cream mt-1">More Happy.</p>
                  <p className="font-body text-sm text-white/40 mt-4">Our unofficial motto since 2017</p>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { v: "50K+", l: "Parties" },
                    { v: "5K+", l: "5-Star Reviews" },
                    { v: "30+", l: "Cities" },
                  ].map((s) => (
                    <div key={s.l} className="card-dark rounded-xl p-4 text-center">
                      <p className="font-heading text-3xl text-ember">{s.v}</p>
                      <p className="font-body text-xs text-white/40 mt-0.5 uppercase tracking-widest">{s.l}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-28 border-t border-white/6 bg-dark-900 relative overflow-hidden">
        <FireOrbs intensity="low" position="center" className="opacity-20" />
        <div className="container-site relative z-10">
          <Reveal>
            <p className="section-label">Our Story</p>
            <h2 className="mt-4 font-display text-5xl font-light leading-tight max-w-xl">
              From one grill to{" "}
              <span className="italic text-fire-gradient">a nationwide movement.</span>
            </h2>
          </Reveal>

          <div className="mt-14 relative">
            {/* Timeline line */}
            <div className="absolute left-5 top-4 bottom-4 w-px bg-gradient-to-b from-ember/40 via-ember/20 to-transparent hidden md:block" />

            <div className="space-y-0">
              {milestones.map((m, i) => (
                <Reveal key={m.year} delay={i * 0.08}>
                  <div className="grid md:grid-cols-[120px_1fr] gap-6 pb-12 last:pb-0 group">
                    <div className="flex items-start gap-4 md:flex-col md:gap-2">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ember/40 bg-ember/10 font-heading text-sm text-ember z-10 transition-all duration-300 group-hover:bg-ember/20">
                        ★
                      </div>
                      <span className="font-heading text-2xl text-ember/60 tracking-wide md:pl-0">{m.year}</span>
                    </div>
                    <div className="pt-1">
                      <h3 className="font-display text-2xl font-medium">{m.title}</h3>
                      <p className="mt-2 font-body text-sm text-white/50 leading-relaxed">{m.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-28 border-t border-white/6 bg-dark-800">
        <div className="container-site">
          <Reveal>
            <p className="section-label">What We Stand For</p>
            <h2 className="mt-4 font-display text-5xl font-light leading-tight max-w-xl">
              The values behind{" "}
              <span className="italic text-fire-gradient">every event.</span>
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {values.map((v, i) => (
              <Reveal key={v.n} delay={i * 0.08}>
                <TiltCard className="h-full">
                  <div className="card-dark rounded-2xl p-8 h-full hover:border-ember/20 hover:shadow-card-hover transition-all duration-300">
                    <span className="font-heading text-5xl text-ember/25">{v.n}</span>
                    <h3 className="mt-4 font-display text-2xl font-medium">{v.title}</h3>
                    <p className="mt-3 font-body text-sm text-white/50 leading-relaxed">{v.body}</p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews callout */}
      <section className="py-20 border-t border-white/6 bg-dark-900">
        <div className="container-site">
          <Reveal>
            <div className="rounded-2xl border border-ember/20 bg-ember/5 p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
              <div className="flex flex-col items-center md:items-start gap-3 flex-1">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 fill-fire-amber text-fire-amber" />)}
                </div>
                <h3 className="font-display text-4xl font-light">5,000+ Five-Star Reviews</h3>
                <p className="font-body text-sm text-white/50">Verified on Google, Yelp, and social platforms</p>
              </div>
              <Link href="/booking" className="btn-primary shrink-0">
                Join the Experience <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
