"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Plus, Minus, Info } from "lucide-react";
import { motion } from "framer-motion";
import { Reveal } from "@/components/reveal";
import { FireOrbs } from "@/components/fire-orbs";

const ADULT_PRICE = 60;
const KID_PRICE = 30;
const MIN_ORDER = 600;
const TRAVEL_PER_MILE = 2;
const FREE_MILES = 20;
const GRATUITY_PCT = 0.2;

const addOnOptions = [
  { id: "filet", label: "Filet Mignon Upgrade", price: 5, perPerson: true },
  { id: "lobster", label: "Lobster Tail Upgrade", price: 10, perPerson: true },
  { id: "noodles", label: "Garlic Noodles Add-On", price: 5, perPerson: true },
];

function Counter({ value, onChange, min = 0 }: { value: number; onChange: (n: number) => void; min?: number }) {
  return (
    <div className="flex items-center gap-3">
      <button
        onClick={() => onChange(Math.max(min, value - 1))}
        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/60 hover:border-ember/50 hover:text-ember transition-all"
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span className="font-heading text-3xl text-cream w-12 text-center">{value}</span>
      <button
        onClick={() => onChange(value + 1)}
        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/60 hover:border-ember/50 hover:text-ember transition-all"
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

function Row({ label, value, highlight = false, small = false }: { label: string; value: string; highlight?: boolean; small?: boolean }) {
  return (
    <div className={`flex items-center justify-between ${small ? "py-2" : "py-3"} border-b border-white/6 last:border-b-0`}>
      <p className={`font-body ${small ? "text-xs text-white/40" : "text-sm text-white/60"}`}>{label}</p>
      <p className={`font-body font-semibold ${highlight ? "text-ember text-base" : small ? "text-xs text-white/50" : "text-sm text-white/80"}`}>{value}</p>
    </div>
  );
}

export default function EstimatorPage() {
  const [adults, setAdults] = useState(10);
  const [kids, setKids] = useState(0);
  const [miles, setMiles] = useState(0);
  const [selectedAddOns, setSelectedAddOns] = useState<Set<string>>(new Set());

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const totalGuests = adults + kids;

  const estimate = useMemo(() => {
    const adultTotal = adults * ADULT_PRICE;
    const kidTotal = kids * KID_PRICE;
    const foodSubtotal = adultTotal + kidTotal;

    const addOnTotal = Array.from(selectedAddOns).reduce((sum, id) => {
      const opt = addOnOptions.find((a) => a.id === id);
      if (!opt) return sum;
      return sum + (opt.perPerson ? opt.price * adults : opt.price);
    }, 0);

    const subtotalBeforeMin = foodSubtotal + addOnTotal;
    const subtotal = Math.max(subtotalBeforeMin, MIN_ORDER);
    const minimumApplied = subtotalBeforeMin < MIN_ORDER;

    const travelMiles = Math.max(0, miles - FREE_MILES);
    const travelFee = travelMiles * TRAVEL_PER_MILE;

    const preGratuity = subtotal + travelFee;
    const gratuityEst = preGratuity * GRATUITY_PCT;
    const total = preGratuity + gratuityEst;

    return { adultTotal, kidTotal, addOnTotal, subtotal, minimumApplied, travelFee, gratuityEst, total, preGratuity };
  }, [adults, kids, miles, selectedAddOns]);

  const fmt = (n: number) =>
    n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[45vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 bg-dark-900" />
        <FireOrbs intensity="medium" position="bottom" />
        <div className="grain-overlay" />
        <div className="vignette" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/60 to-transparent" />
        <div className="container-site relative z-10 pb-14 pt-32">
          <Reveal><p className="section-label">Party Estimator</p></Reveal>
          <Reveal delay={0.06}>
            <h1 className="mt-5 font-display text-5xl md:text-7xl font-light leading-[0.95] tracking-tight max-w-3xl">
              Estimate your{" "}
              <span className="italic text-fire-gradient">party cost.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-5 font-body text-white/50 max-w-lg">
              Adjust guest count, add-ons, and travel distance to get an instant estimate. No commitment required, just a transparent look at pricing.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Estimator */}
      <section className="py-20 border-t border-white/6 bg-dark-800">
        <div className="container-site">
          <div className="grid gap-10 md:grid-cols-12 items-start">
            {/* Controls */}
            <div className="md:col-span-7 space-y-6">
              {/* Adults */}
              <Reveal>
                <div className="card-dark rounded-2xl p-7">
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div>
                      <p className="font-display text-xl font-medium">Adults</p>
                      <p className="font-body text-sm text-white/40 mt-0.5">Ages 13+ · <span className="text-ember font-semibold">$60/person</span></p>
                    </div>
                    <Counter value={adults} onChange={setAdults} min={0} />
                  </div>
                </div>
              </Reveal>

              {/* Kids */}
              <Reveal delay={0.06}>
                <div className="card-dark rounded-2xl p-7">
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div>
                      <p className="font-display text-xl font-medium">Children</p>
                      <p className="font-body text-sm text-white/40 mt-0.5">Ages 5–12 · <span className="text-ember font-semibold">$30/child</span> · Under 5 free</p>
                    </div>
                    <Counter value={kids} onChange={setKids} min={0} />
                  </div>
                </div>
              </Reveal>

              {/* Travel */}
              <Reveal delay={0.1}>
                <div className="card-dark rounded-2xl p-7">
                  <div className="flex items-start justify-between gap-4 flex-wrap mb-5">
                    <div>
                      <p className="font-display text-xl font-medium">Travel Distance</p>
                      <p className="font-body text-sm text-white/40 mt-0.5">First 20 miles free · $2/mile after</p>
                    </div>
                    <span className="font-heading text-3xl text-cream">{miles} mi</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={60}
                    value={miles}
                    onChange={(e) => setMiles(Number(e.target.value))}
                    className="w-full accent-ember cursor-pointer"
                  />
                  <div className="flex justify-between mt-1">
                    <span className="font-body text-xs text-white/30">0 mi</span>
                    <span className="font-body text-xs text-ember/60">20 mi free</span>
                    <span className="font-body text-xs text-white/30">60 mi</span>
                  </div>
                </div>
              </Reveal>

              {/* Add-ons */}
              <Reveal delay={0.14}>
                <div className="card-dark rounded-2xl p-7">
                  <p className="font-display text-xl font-medium mb-5">Optional Add-Ons</p>
                  <div className="space-y-3">
                    {addOnOptions.map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => toggleAddOn(opt.id)}
                        className={`w-full flex items-center justify-between gap-4 rounded-xl border p-4 transition-all duration-200 ${
                          selectedAddOns.has(opt.id)
                            ? "border-ember/60 bg-ember/8"
                            : "border-white/8 hover:border-ember/30"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`h-4 w-4 rounded-full border-2 transition-colors ${selectedAddOns.has(opt.id) ? "border-ember bg-ember" : "border-white/25"}`} />
                          <p className="font-body text-sm text-left">{opt.label}</p>
                        </div>
                        <span className="font-body text-sm font-semibold text-ember shrink-0">
                          +{fmt(opt.price)}/person
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Summary */}
            <div className="md:col-span-5 md:sticky md:top-24">
              <Reveal delay={0.1}>
                <motion.div
                  key={JSON.stringify({ adults, kids, miles, selectedAddOns: Array.from(selectedAddOns) })}
                  initial={{ scale: 0.98, opacity: 0.7 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.2 }}
                  className="card-dark rounded-2xl overflow-hidden"
                >
                  <div className="bg-ember/8 border-b border-ember/15 p-6">
                    <p className="section-label">Your Estimate</p>
                    <p className="font-heading text-5xl text-ember mt-2">{fmt(estimate.total)}</p>
                    <p className="font-body text-xs text-white/40 mt-1">Estimated total incl. 20% gratuity</p>
                  </div>

                  <div className="p-6">
                    <Row label={`Adults (${adults} × $${ADULT_PRICE})`} value={fmt(estimate.adultTotal)} />
                    {kids > 0 && <Row label={`Children (${kids} × $${KID_PRICE})`} value={fmt(estimate.kidTotal)} />}
                    {estimate.addOnTotal > 0 && <Row label="Add-ons" value={fmt(estimate.addOnTotal)} />}
                    {estimate.minimumApplied && (
                      <Row label="Minimum order applied" value={fmt(MIN_ORDER)} small />
                    )}
                    {estimate.travelFee > 0 && (
                      <Row label={`Travel (${Math.max(0, miles - FREE_MILES)} mi × $${TRAVEL_PER_MILE})`} value={fmt(estimate.travelFee)} small />
                    )}
                    <div className="border-t border-white/10 mt-3 pt-3">
                      <Row label="Subtotal (before gratuity)" value={fmt(estimate.preGratuity)} />
                      <Row label="Estimated gratuity (20%)" value={fmt(estimate.gratuityEst)} small />
                    </div>
                    <div className="border-t border-ember/20 mt-3 pt-3 flex items-center justify-between">
                      <p className="font-display text-lg font-medium">Estimated Total</p>
                      <p className="font-heading text-3xl text-ember">{fmt(estimate.total)}</p>
                    </div>

                    <div className="mt-4 rounded-xl border border-white/8 bg-white/2 p-3 flex items-start gap-2">
                      <Info className="h-3.5 w-3.5 text-white/30 shrink-0 mt-0.5" />
                      <p className="font-body text-xs text-white/35 leading-relaxed">
                        This is an estimate only. Final pricing will be confirmed at booking. Gratuity is not included in the base rate and is at the guest&apos;s discretion. Sales tax may apply.
                      </p>
                    </div>

                    <div className="mt-5 space-y-3">
                      <p className="font-body text-xs text-white/40 text-center">
                        {totalGuests} guests · {totalGuests === 0 ? "add guests above" : `~${fmt(estimate.preGratuity / Math.max(totalGuests, 1))}/person`}
                      </p>
                      <Link href="/booking" className="btn-primary w-full justify-center">
                        Book Now <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
