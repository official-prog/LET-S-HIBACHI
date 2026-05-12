"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal } from "@/components/reveal";
import { FireOrbs } from "@/components/fire-orbs";
import { cn } from "@/lib/utils";

const categories = [
  {
    label: "Booking & Pricing",
    items: [
      {
        q: "How much does it cost?",
        a: "Adults are $60/person, children ages 5–12 are $30/child, and children under 5 are free. There is a $600 minimum per event. Optional upgrades include Filet Mignon (+$5/person), Lobster Tail (+$10/person), and Garlic Noodles (+$5/person). Chef gratuity (typically 18–25%), sales tax, and travel beyond 20 miles are not included in the per-person rate.",
      },
      {
        q: "Is there a travel fee?",
        a: "The first 20 miles from our nearest location are complimentary. Beyond that, a $2/mile travel fee applies. For NY/NJ bookings, please contact us directly for specific pricing.",
      },
      {
        q: "How far in advance should I book?",
        a: "We recommend booking at least 2 weeks in advance, especially for weekend dates. Peak season (spring and summer) books up quickly, earlier is always better. Same-week bookings may be available depending on chef availability.",
      },
      {
        q: "What is your cancellation policy?",
        a: "We require 72-hour advance notice for cancellations. Deposits are transferable to a future booking within 6 months of the original event date.",
      },
      {
        q: "Do you offer gift cards?",
        a: "Yes! Gift cards are available for purchase through our website and make perfect birthday, holiday, or anniversary gifts.",
      },
    ],
  },
  {
    label: "The Experience",
    items: [
      {
        q: "What exactly is included in my per-person rate?",
        a: "Your rate includes the professional chef, portable hibachi grill, all food ingredients (2 protein selections per guest, fried rice, cooked vegetables, side salad, Yum Yum sauce, ginger sauce), sake for guests 21+, live entertainment and tricks, and complete setup and cleanup.",
      },
      {
        q: "How long does a hibachi experience last?",
        a: "A typical Let's Hibachi event lasts 2–3 hours from setup to cleanup. The chef arrives 10–15 minutes before the event start time to set up. Cooking and entertainment typically take 1.5–2 hours.",
      },
      {
        q: "Can I bring my own food or ingredients?",
        a: "Outside proteins and ingredients cannot be brought to events due to insurance and food safety requirements. All food is sourced fresh by us to ensure quality and safety.",
      },
      {
        q: "What fire tricks and entertainment can we expect?",
        a: "Our chefs perform onion volcanoes, flaming sake shots, shrimp and mushroom tosses, spinning spatula tricks, synchronized cooking routines, and interactive games. Every show is adapted to your group's energy and age range.",
      },
    ],
  },
  {
    label: "Logistics & Setup",
    items: [
      {
        q: "What space do I need to provide?",
        a: "We need a flat, well-ventilated area of approximately 8–10 feet wide × 8–10 feet deep minimum. The grill is roughly 68\" L × 28\" W × 41\" H. Outdoor settings are preferred. Indoor cooking requires ceilings of 10+ feet with strong ventilation near windows or glass doors.",
      },
      {
        q: "Do you cook indoors?",
        a: "Yes, with conditions. Indoor venues require at minimum 10-foot ceilings with strong ventilation near windows or glass doors. Covered patios, garages (with open doors), and tents (10+ feet minimum) also work well with weather contingencies.",
      },
      {
        q: "What do I need to provide as the host?",
        a: "You provide tables, chairs, place settings, and napkins for your guests. Let's Hibachi does not provide furniture or table rentals, but we can recommend local rental partners in every city we serve.",
      },
      {
        q: "What happens if it rains?",
        a: "We work with you on weather contingencies. Options include indoor cooking (with proper ventilation), covered patio service, garage setups, or tent cooking with minimum 10-foot clearance. We'll communicate and plan alternatives before your event.",
      },
      {
        q: "How large of a group can you handle?",
        a: "We can handle any size from the minimum ($600) all the way to 300+ guests. For groups of 50+ guests, we may switch to a buffet-style service with a modified entertainment format. Multiple chefs are deployed for large events at no additional per-person cost.",
      },
    ],
  },
  {
    label: "Diet & Safety",
    items: [
      {
        q: "Do you accommodate dietary restrictions?",
        a: "Yes. We accommodate vegetarian, vegan, gluten-free, dairy-free, keto, halal, kosher, and allergy-friendly diets with advance notice at booking. Please disclose all restrictions at the time of booking so our chefs can prepare accordingly.",
      },
      {
        q: "How do you handle food allergies?",
        a: "Guests must disclose all allergies at booking. Our chefs implement allergen-aware cooking practices and cross-contamination prevention protocols. Please be thorough when listing allergies, our team reviews them before every event.",
      },
      {
        q: "Is the event insured?",
        a: "Yes. General event insurance is included with every booking. For large parties, hosts can optionally purchase separate one-day event insurance as an added layer of coverage. All chefs are professionally trained with strict safety protocols.",
      },
      {
        q: "Is hibachi safe for children?",
        a: "Absolutely. Our chefs are trained to create a safe environment for all ages. The entertainment is designed to engage guests from 8 to 80. Fire tricks are performed at safe distances with professional equipment.",
      },
    ],
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className={cn(
        "border-b border-white/6 last:border-b-0 cursor-pointer",
        open && "bg-white/2"
      )}
    >
      <button
        className="w-full flex items-start justify-between gap-4 py-6 px-6 text-left"
        onClick={() => setOpen(!open)}
      >
        <p className="font-display text-lg font-medium leading-snug">{q}</p>
        <span className="shrink-0 mt-0.5 flex h-6 w-6 items-center justify-center rounded-full border border-white/15 text-ember transition-colors">
          {open ? <Minus className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
        </span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="font-body text-sm text-white/55 leading-relaxed px-6 pb-6">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[50vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 bg-dark-900" />
        <FireOrbs intensity="medium" position="bottom" />
        <div className="grain-overlay" />
        <div className="vignette" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/50 to-transparent" />
        <div className="container-site relative z-10 pb-16 pt-36">
          <Reveal><p className="section-label">FAQ</p></Reveal>
          <Reveal delay={0.06}>
            <h1 className="mt-5 font-display text-6xl md:text-8xl font-light leading-[0.95] tracking-tight max-w-3xl">
              Got questions?{" "}
              <span className="italic text-fire-gradient">We have answers.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-7 font-body text-lg text-white/55 leading-relaxed max-w-xl">
              Everything you need to know before booking your private hibachi experience, pricing, logistics, diet, and more.
            </p>
          </Reveal>
        </div>
      </section>

      {/* FAQ Body */}
      <section className="py-28 border-t border-white/6 bg-dark-800">
        <div className="container-site">
          {/* Category tabs */}
          <Reveal>
            <div className="flex flex-wrap gap-3 mb-12">
              {categories.map((cat, i) => (
                <button
                  key={cat.label}
                  onClick={() => setActiveCategory(i)}
                  className={cn(
                    "font-body text-sm px-5 py-2 rounded-full border transition-all duration-200",
                    activeCategory === i
                      ? "bg-ember border-ember text-white"
                      : "border-white/12 text-white/50 hover:border-ember/40 hover:text-white"
                  )}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="max-w-3xl">
            <Reveal>
              <div className="rounded-2xl border border-white/8 overflow-hidden">
                {categories[activeCategory].items.map((item) => (
                  <FAQItem key={item.q} q={item.q} a={item.a} />
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="mt-10 max-w-3xl">
            <div className="rounded-2xl border border-ember/20 bg-ember/5 p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="flex-1">
                <p className="font-display text-lg font-medium">Still have questions?</p>
                <p className="font-body text-sm text-white/50 mt-1">
                  Call us at <a href="tel:8336677253" className="text-ember hover:underline">(833) 667-7253</a>, text{" "}
                  <a href="sms:8326592121" className="text-ember hover:underline">(832) 659-2121</a>, or email{" "}
                  <a href="mailto:questions@letshibachi.com" className="text-ember hover:underline">questions@letshibachi.com</a>.
                  We&apos;re available Mon–Sun, 9AM–9PM.
                </p>
              </div>
              <Link href="/contact" className="btn-primary shrink-0 text-sm py-2.5">
                Contact Us <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 border-t border-white/6 bg-dark-900 relative overflow-hidden">
        <FireOrbs intensity="low" position="center" className="opacity-25" />
        <div className="container-site relative z-10 text-center max-w-xl mx-auto">
          <Reveal>
            <h2 className="font-display text-5xl font-light leading-tight">
              Ready to book?{" "}
              <span className="italic text-fire-gradient">Let&apos;s go.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-8 flex gap-4 justify-center flex-wrap">
              <Link href="/booking" className="btn-primary">
                Book Now <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/estimator" className="btn-ghost">
                Get a Price Estimate
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
