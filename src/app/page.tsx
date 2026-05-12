"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight, Star, ChevronDown, Flame, Users, MapPin, Shield,
  Clock, HeartHandshake, Utensils, Sparkles, PhoneCall, CheckCircle2,
} from "lucide-react";
import { Reveal } from "@/components/reveal";
import { FireOrbs, EmberParticles } from "@/components/fire-orbs";
import { TiltCard } from "@/components/tilt-card";

gsap.registerPlugin(ScrollTrigger);

/* ─── Data ─── */
const heroStats = [
  { value: "50K+", label: "Parties Served" },
  { value: "5,000+", label: "Five-Star Ratings" },
  { value: "30+", label: "Cities Nationwide" },
];

const marqueeItems = [
  "50,000+ PARTIES SERVED",
  "★ 5,000+ FIVE-STAR RATINGS",
  "30+ CITIES NATIONWIDE",
  "FOUNDED 2017",
  "#1 AT-HOME HIBACHI",
  "MORE SAKE, MORE HAPPY",
];

const pillars = [
  {
    emoji: "🍽️",
    headline: "Let's Eat",
    sub: "Delicious",
    body: "A full teppanyaki-style feast, 2 premium proteins per guest, hibachi fried rice, cooked vegetables, fresh salad, and our signature Yum Yum sauce. All cooked live by your personal chef.",
    color: "from-orange-950/60 to-amber-950/40",
  },
  {
    emoji: "🎉",
    headline: "Let's Laugh",
    sub: "Entertainment",
    body: "Interactive shows and games that engage guests of all ages, from 8 to 80. Onion volcanoes, shrimp tosses, flaming sake shots, and chef banter that keeps everyone laughing all night.",
    color: "from-red-950/60 to-orange-950/40",
  },
  {
    emoji: "✨",
    headline: "Let's Hibachi",
    sub: "Unforgettable",
    body: "The complete experience that turns ordinary occasions into legendary memories. Birthdays, corporate events, bachelorette parties, family gatherings, we show up and make it unforgettable.",
    color: "from-amber-950/50 to-red-950/30",
  },
];

const whyUs = [
  { Icon: Sparkles, title: "Interactive Shows & Games", body: "Your chef is equal parts entertainer and culinary artist, every event is a live performance." },
  { Icon: PhoneCall, title: "24/7 Online Support", body: "Questions before your event? Our team is available around the clock to assist you." },
  { Icon: Star, title: "Highest-Rated Hibachi Company", body: "5,000+ five-star reviews and counting. We've earned the #1 rank the hard way." },
  { Icon: Utensils, title: "Customizable Menus", body: "Vegetarian, gluten-free, keto, halal, kosher, we accommodate every dietary need with advance notice." },
  { Icon: HeartHandshake, title: "Fresh Premium Ingredients", body: "Every protein is market-fresh and hand-selected. We never cut corners on what goes on the grill." },
  { Icon: Shield, title: "Insured Professional Chefs", body: "Every event is fully insured. Our chefs are professionally trained with strict safety protocols." },
];

const steps = [
  { n: "01", t: "Reserve Online", d: "Book your date and guest count in minutes using our online booking system. No upfront payment required." },
  { n: "02", t: "Confirm Details", d: "We reach out to confirm protein selections, dietary needs, and logistics. Zero stress for you." },
  { n: "03", t: "Enjoy the Show", d: "Your chef arrives early, sets up completely, cooks live, and cleans up after. You just relax and enjoy." },
];

const eventTypes = [
  { tag: "01", title: "Birthday Parties", sub: "Make it legendary", body: "Turn any birthday into the event everyone talks about for years. Live fire, incredible food, and crowd interaction that fits every age group.", color: "from-orange-950/60 to-red-950/30" },
  { tag: "02", title: "Corporate Events", sub: "Impress every guest", body: "Elevate team dinners, client entertainment, and corporate celebrations with a premium experience nobody's ever had before.", color: "from-amber-950/40 to-orange-950/25" },
  { tag: "03", title: "Bachelorette / Bachelor", sub: "Party with fire", body: "Pre-wedding celebrations deserve more than a bar crawl. Live hibachi, flowing sake, and energy that lasts all night.", color: "from-red-950/60 to-orange-950/35" },
  { tag: "04", title: "Family Gatherings", sub: "Everyone's invited", body: "Reunions, holidays, graduations, hibachi brings everyone to the same table. Kids love the fire tricks, adults love the food.", color: "from-orange-950/40 to-amber-950/25" },
];

const testimonials = [
  { quote: "The most incredible party experience I've ever had. Our chef was amazing, he had everyone laughing and amazed the whole night. Worth every penny.", name: "Sarah M.", event: "Birthday Party · Atlanta, GA", stars: 5 },
  { quote: "Booked for our company holiday dinner and it completely blew everyone away. Way better than any restaurant and so much more personal and fun.", name: "James K.", event: "Corporate Event · Dallas, TX", stars: 5 },
  { quote: "My bachelorette party was absolutely perfect. The fire show had everyone screaming in the best way. The food was incredible too!", name: "Priya L.", event: "Bachelorette Party · Houston, TX", stars: 5 },
];

/* ─── Sections ─── */

function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 600], ["0%", "30%"]);
  const textY = useTransform(scrollY, [0, 600], ["0%", "-12%"]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  const bgYSpring = useSpring(bgY, { stiffness: 80, damping: 20 });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".hero-word", { opacity: 0, y: 80, rotateX: -40 }, {
        opacity: 1, y: 0, rotateX: 0, duration: 1.2, ease: "expo.out", stagger: 0.09, delay: 0.3,
      });
      gsap.fromTo(".hero-badge", { opacity: 0, y: -12 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", delay: 0.2 });
      gsap.fromTo(".hero-sub", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", delay: 0.8 });
      gsap.fromTo(".hero-ctas", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", delay: 1.0 });
      gsap.fromTo(".hero-stats", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", delay: 1.1, stagger: 0.08 });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      <motion.div className="absolute inset-0" style={{ y: bgYSpring }}>
        <div className="absolute inset-0 bg-dark-900" />
        <FireOrbs intensity="high" position="bottom" />
        <EmberParticles count={22} />
      </motion.div>
      <div className="grain-overlay" />
      <div className="vignette" />
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-dark-900 to-transparent pointer-events-none" />

      <motion.div className="container-site relative z-10 pt-28 pb-20 flex flex-col items-center text-center" style={{ y: textY, opacity }}>
        <div className="hero-badge mb-8 inline-flex items-center gap-2 rounded-full border border-ember/30 bg-ember/10 px-4 py-1.5 opacity-0">
          <Flame className="h-3 w-3 text-ember" />
          <span className="section-label text-[10px]">#1 At-Home Hibachi Experience</span>
        </div>

        <div style={{ perspective: "800px" }}>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-1">
            {["HIBACHI", "AT", "HOME."].map((word) => (
              <span
                key={word}
                className="hero-word block font-heading text-[clamp(60px,13vw,150px)] leading-none tracking-wider opacity-0"
                style={word === "HOME." ? {
                  color: "transparent",
                  WebkitTextStroke: "1.5px rgba(255,107,26,0.75)",
                  textShadow: "0 0 80px rgba(255,107,26,0.35)",
                } : {}}
              >
                {word}
              </span>
            ))}
          </div>
        </div>

        <p className="hero-sub mt-8 max-w-xl font-body text-lg text-white/60 leading-relaxed opacity-0">
          Experience entertainment, delicious food, and pure enjoyment, without any work, mess, or stress.
        </p>

        <div className="hero-ctas mt-10 flex flex-wrap gap-4 justify-center opacity-0">
          <Link href="/booking" className="btn-primary text-sm">
            Book Now <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/estimator" className="btn-ghost text-sm">
            Get a Price Estimate
          </Link>
        </div>

        {/* Stats */}
        <div className="mt-14 flex flex-wrap justify-center gap-8 md:gap-14">
          {heroStats.map((s) => (
            <div key={s.label} className="hero-stats text-center opacity-0">
              <p className="font-heading text-4xl md:text-5xl text-ember">{s.value}</p>
              <p className="font-body text-xs text-white/40 mt-1 tracking-widest uppercase">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Stars */}
        <div className="hero-sub mt-8 flex items-center gap-2 opacity-0">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="h-3.5 w-3.5 fill-fire-amber text-fire-amber" />
          ))}
          <span className="font-body text-sm text-white/45 ml-1">5,000+ five-star reviews</span>
        </div>
      </motion.div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        style={{ opacity }}
      >
        <span className="font-body text-[10px] tracking-[0.2em] text-white/25 uppercase">Scroll</span>
        <ChevronDown className="h-4 w-4 text-white/25" />
      </motion.div>
    </section>
  );
}

function MarqueeBar() {
  const doubled = [...marqueeItems, ...marqueeItems];
  return (
    <div className="border-y border-white/6 bg-dark-800 overflow-hidden py-4">
      <div className="flex animate-marquee gap-0 w-max">
        {doubled.map((item, i) => (
          <div key={i} className="flex items-center gap-2 px-8 shrink-0 border-r border-white/8 last:border-r-0">
            <Flame className="h-3 w-3 text-ember shrink-0" />
            <span className="font-heading text-sm tracking-widest text-white/50 whitespace-nowrap">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ThreePillarsSection() {
  return (
    <section className="py-28 bg-dark-900">
      <div className="container-site">
        <Reveal>
          <p className="section-label text-center">The Experience</p>
          <h2 className="mt-4 font-display text-5xl md:text-6xl font-light leading-[0.95] tracking-tight text-center max-w-3xl mx-auto">
            Three reasons guests{" "}
            <span className="italic text-fire-gradient">never forget it.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.headline} delay={i * 0.1}>
              <TiltCard className="h-full">
                <div className={`relative overflow-hidden rounded-2xl border border-white/8 bg-gradient-to-br ${p.color} p-8 h-full flex flex-col gap-5 hover:border-ember/25 hover:shadow-card-hover transition-all duration-300`}>
                  <span className="text-5xl">{p.emoji}</span>
                  <div>
                    <p className="font-body text-xs text-ember/70 tracking-widest uppercase font-semibold">{p.sub}</p>
                    <h3 className="mt-2 font-heading text-4xl tracking-wide">{p.headline}</h3>
                    <p className="mt-4 font-body text-sm text-white/55 leading-relaxed">{p.body}</p>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-ember/30 to-transparent" />
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  return (
    <section className="py-28 border-t border-white/6 bg-dark-800 relative overflow-hidden">
      <FireOrbs intensity="low" position="center" className="opacity-35" />
      <div className="grain-overlay opacity-40" />
      <div className="container-site relative z-10">
        <div className="grid gap-16 md:grid-cols-2 items-center">
          <Reveal>
            <p className="section-label">How It Works</p>
            <h2 className="mt-5 font-display text-5xl md:text-6xl font-light leading-tight">
              Three steps to{" "}
              <span className="italic text-fire-gradient">an unforgettable night.</span>
            </h2>
            <p className="mt-6 font-body text-white/50 leading-relaxed max-w-md">
              We handle every detail, setup, cooking, entertainment, and cleanup, so you can be a guest at your own party.
            </p>
            <div className="mt-8">
              <Link href="/booking" className="btn-primary">
                Reserve Online <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div>
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.1}>
                <div className="flex gap-6 pb-10 last:pb-0 group">
                  <div className="flex flex-col items-center">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ember/40 bg-ember/10 font-heading text-base text-ember transition-all duration-300 group-hover:bg-ember/20 group-hover:border-ember/70">
                      {s.n}
                    </div>
                    {i < steps.length - 1 && (
                      <div className="mt-3 w-px flex-1 bg-gradient-to-b from-ember/30 to-transparent" />
                    )}
                  </div>
                  <div className="pt-1.5">
                    <h3 className="font-display text-2xl font-medium">{s.t}</h3>
                    <p className="mt-2 font-body text-sm text-white/50 leading-relaxed">{s.d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PricingOverviewSection() {
  return (
    <section className="py-28 border-t border-white/6 bg-dark-900 relative overflow-hidden">
      <FireOrbs intensity="low" position="center" className="opacity-25" />
      <div className="container-site relative z-10">
        <div className="grid gap-12 md:grid-cols-2 items-center">
          <Reveal>
            <p className="section-label">Transparent Pricing</p>
            <h2 className="mt-5 font-display text-5xl md:text-6xl font-light leading-tight">
              Simple, honest{" "}
              <span className="italic text-fire-gradient">pricing.</span>
            </h2>
            <p className="mt-6 font-body text-white/50 leading-relaxed">
              No hidden fees, no surprises. Our per-person rate includes everything, chef, grill, ingredients, entertainment, setup, and cleanup.
            </p>
            <div className="mt-8 flex gap-4">
              <Link href="/estimator" className="btn-primary">
                Calculate Your Quote <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/menu" className="btn-ghost">
                Full Menu
              </Link>
            </div>
          </Reveal>

          <div className="space-y-4">
            {/* Pricing cards */}
            {[
              { label: "Adults", price: "$60", per: "/ person", note: "Full hibachi experience" },
              { label: "Children (Ages 5–12)", price: "$30", per: "/ child", note: "Same menu, half price" },
              { label: "Under 5", price: "FREE", per: "", note: "Complimentary for little ones" },
            ].map((item, i) => (
              <Reveal key={item.label} delay={i * 0.08}>
                <div className="card-dark rounded-2xl p-5 flex items-center justify-between gap-4 hover:border-ember/25 hover:shadow-card-hover transition-all duration-300">
                  <div>
                    <p className="font-display text-lg font-medium">{item.label}</p>
                    <p className="font-body text-xs text-white/40 mt-0.5">{item.note}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-heading text-3xl text-ember">{item.price}</span>
                    <span className="font-body text-xs text-white/35 ml-1">{item.per}</span>
                  </div>
                </div>
              </Reveal>
            ))}

            <Reveal delay={0.28}>
              <div className="rounded-2xl border border-ember/20 bg-ember/5 p-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-4 w-4 text-ember shrink-0 mt-0.5" />
                  <div>
                    <p className="font-body text-sm font-semibold text-ember">$600 minimum per event</p>
                    <p className="font-body text-xs text-white/45 mt-1 leading-relaxed">
                      First 20 travel miles complimentary. $2/mile thereafter. Chef gratuity (18–25%) not included.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyChooseSection() {
  return (
    <section className="py-28 border-t border-white/6 bg-dark-800">
      <div className="container-site">
        <Reveal>
          <p className="section-label text-center">Why Let&apos;s Hibachi</p>
          <h2 className="mt-4 font-display text-5xl md:text-6xl font-light leading-tight text-center max-w-2xl mx-auto">
            The highest-rated hibachi{" "}
            <span className="italic text-fire-gradient">company in America.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyUs.map((w, i) => (
            <Reveal key={w.title} delay={i * 0.07}>
              <TiltCard className="h-full">
                <div className="card-dark rounded-2xl p-7 h-full flex flex-col gap-4 hover:shadow-card-hover hover:border-ember/20 transition-all duration-300 group">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-ember/10 border border-ember/20 text-ember group-hover:bg-ember/20 transition-colors duration-300">
                    <w.Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl font-medium">{w.title}</h3>
                  <p className="font-body text-sm text-white/50 leading-relaxed">{w.body}</p>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function EventTypesSection() {
  return (
    <section className="py-28 border-t border-white/6 bg-dark-900">
      <div className="container-site">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <Reveal>
            <p className="section-label">Occasions</p>
            <h2 className="mt-4 font-display text-5xl md:text-6xl font-light leading-tight max-w-lg">
              Every gathering,{" "}
              <span className="italic text-fire-gradient">elevated.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link href="/booking" className="btn-ghost shrink-0 self-start md:self-auto">
              Book Your Event <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {eventTypes.map((e, i) => (
            <Reveal key={e.tag} delay={i * 0.07}>
              <TiltCard intensity={5} className="h-full">
                <div className={`relative overflow-hidden rounded-2xl border border-white/8 bg-gradient-to-br ${e.color} p-8 h-full flex flex-col gap-5 min-h-[220px] group transition-all duration-300 hover:border-ember/25 hover:shadow-card-hover`}>
                  <div className="flex items-start justify-between">
                    <span className="font-body text-xs font-semibold tracking-[0.2em] text-ember/70">/ {e.tag}</span>
                    <ArrowRight className="h-4 w-4 text-white/20 group-hover:text-ember group-hover:translate-x-1 transition-all duration-300" />
                  </div>
                  <div className="flex-1">
                    <p className="font-body text-xs text-white/40 tracking-widest uppercase mb-2">{e.sub}</p>
                    <h3 className="font-display text-3xl md:text-4xl font-medium leading-tight">{e.title}</h3>
                    <p className="mt-3 font-body text-sm text-white/50 leading-relaxed">{e.body}</p>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-ember/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhatIsIncludedSection() {
  const included = [
    "Professional hibachi chef",
    "Portable teppanyaki grill",
    "2 premium proteins per guest",
    "Hibachi fried rice",
    "Cooked fresh vegetables",
    "Fresh side salad",
    "Signature Yum Yum sauce",
    "Sake for guests 21+",
    "Live entertainment & tricks",
    "Full setup & cleanup",
  ];

  return (
    <section className="py-28 border-t border-white/6 bg-dark-800 relative overflow-hidden">
      <FireOrbs intensity="low" position="center" className="opacity-20" />
      <div className="container-site relative z-10">
        <div className="grid gap-12 md:grid-cols-2 items-center">
          <Reveal>
            <p className="section-label">What&apos;s Included</p>
            <h2 className="mt-5 font-display text-5xl md:text-6xl font-light leading-tight">
              Everything you need.{" "}
              <span className="italic text-fire-gradient">Nothing you don&apos;t.</span>
            </h2>
            <p className="mt-6 font-body text-white/50 leading-relaxed">
              Your per-person rate covers the complete experience. The only things you provide are tables, chairs, and your guests.
            </p>
            <div className="mt-8 flex gap-4">
              <Link href="/booking" className="btn-primary">
                Book Now <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/faq" className="btn-ghost">
                See FAQ
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 gap-3">
            {included.map((item, i) => (
              <Reveal key={item} delay={i * 0.04}>
                <div className="flex items-start gap-3 card-dark rounded-xl p-4 hover:border-ember/20 transition-colors">
                  <CheckCircle2 className="h-4 w-4 text-ember shrink-0 mt-0.5" />
                  <p className="font-body text-sm text-white/70 leading-snug">{item}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="py-28 border-t border-white/6 bg-dark-900 relative overflow-hidden">
      <FireOrbs intensity="low" position="center" className="opacity-20" />
      <div className="container-site relative z-10">
        <Reveal>
          <p className="section-label text-center">What Guests Say</p>
          <h2 className="mt-4 font-display text-5xl md:text-6xl font-light leading-tight text-center max-w-2xl mx-auto">
            Real events.{" "}
            <span className="italic text-fire-gradient">Real reactions.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <TiltCard className="h-full">
                <div className="card-dark rounded-2xl p-7 h-full flex flex-col gap-5 hover:shadow-card-hover hover:border-ember/15 transition-all duration-300">
                  <div className="flex gap-0.5">
                    {[...Array(t.stars)].map((_, j) => (
                      <Star key={j} className="h-3.5 w-3.5 fill-fire-amber text-fire-amber" />
                    ))}
                  </div>
                  <blockquote className="font-display text-xl font-light leading-relaxed text-white/85 italic flex-1">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <div className="border-t border-white/6 pt-5">
                    <p className="font-body font-semibold text-sm">{t.name}</p>
                    <p className="font-body text-xs text-white/40 mt-0.5">{t.event}</p>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-10 text-center">
          <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/3 px-6 py-3">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => <Star key={i} className="h-3 w-3 fill-fire-amber text-fire-amber" />)}
            </div>
            <span className="font-body text-sm text-white/50">5,000+ five-star reviews on Google, Yelp & more</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ServiceAreaCallout() {
  const regions = ["West", "South", "Midwest", "Northeast"];
  return (
    <section className="py-20 border-t border-white/6 bg-dark-800">
      <div className="container-site">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <Reveal>
            <div className="flex items-center gap-4">
              <MapPin className="h-8 w-8 text-ember" style={{ filter: "drop-shadow(0 0 12px rgba(255,107,26,0.6))" }} />
              <div>
                <p className="font-heading text-3xl tracking-wide">30+ Cities Nationwide</p>
                <p className="font-body text-sm text-white/45 mt-1">Now serving {regions.join(" · ")}</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-wrap gap-3 justify-center">
            {["Atlanta", "Dallas", "Houston", "Miami", "Chicago", "Los Angeles", "Phoenix", "New York"].map((city) => (
              <span key={city} className="font-body text-xs text-white/50 border border-white/8 rounded-full px-3 py-1 hover:border-ember/30 hover:text-white transition-colors">
                {city}
              </span>
            ))}
            <Link href="/locations" className="font-body text-xs text-ember border border-ember/30 rounded-full px-3 py-1 hover:bg-ember/10 transition-colors">
              +22 more cities →
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="relative py-36 overflow-hidden border-t border-white/6">
      <div className="absolute inset-0 bg-dark-900" />
      <FireOrbs intensity="high" position="center" />
      <EmberParticles count={14} />
      <div className="grain-overlay" />
      <div className="vignette" />

      <div className="container-site relative z-10 text-center max-w-3xl mx-auto">
        <Reveal>
          <p className="section-label">Book Your Experience</p>
          <h2 className="mt-6 font-display text-6xl md:text-8xl font-light leading-[0.95] tracking-tight">
            Ready to{" "}
            <span className="italic text-fire-gradient">bring the heat?</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-8 font-body text-lg text-white/55 leading-relaxed max-w-lg mx-auto">
            Join 50,000+ satisfied guests who turned their ordinary gatherings into extraordinary memories.
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-wrap gap-4 justify-center">
            <Link href="/booking" className="btn-primary">
              Book Your Event <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/estimator" className="btn-ghost">
              Get a Free Estimate
            </Link>
          </div>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm text-white/35 font-body">
            <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-ember" /> Available 7 days a week, 9AM–9PM</span>
            <span className="flex items-center gap-2"><Users className="h-4 w-4 text-ember" /> Groups of 10 to 300+</span>
            <span className="flex items-center gap-2"><Shield className="h-4 w-4 text-ember" /> Fully insured every event</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MarqueeBar />
      <ThreePillarsSection />
      <HowItWorksSection />
      <PricingOverviewSection />
      <WhyChooseSection />
      <EventTypesSection />
      <WhatIsIncludedSection />
      <TestimonialsSection />
      <ServiceAreaCallout />
      <CTASection />
    </>
  );
}
