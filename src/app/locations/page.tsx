"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, MapPin, Check, Zap } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { FireOrbs } from "@/components/fire-orbs";
import { TiltCard } from "@/components/tilt-card";
import { cn } from "@/lib/utils";

type Region = "all" | "west" | "south" | "midwest" | "northeast";

const regions: { id: Region; label: string; cities: { name: string; state: string; tag?: string }[] }[] = [
  {
    id: "west",
    label: "West",
    cities: [
      { name: "Los Angeles", state: "CA" },
      { name: "San Diego", state: "CA" },
      { name: "San Francisco", state: "CA" },
      { name: "San Jose", state: "CA" },
      { name: "Sacramento", state: "CA" },
      { name: "Santa Barbara", state: "CA" },
      { name: "Orange County", state: "CA" },
      { name: "Phoenix", state: "AZ" },
      { name: "Scottsdale", state: "AZ" },
      { name: "Las Vegas", state: "NV" },
      { name: "Denver", state: "CO", tag: "New" },
      { name: "Salt Lake City", state: "UT" },
      { name: "Seattle", state: "WA" },
      { name: "Palm Springs", state: "CA" },
    ],
  },
  {
    id: "south",
    label: "South",
    cities: [
      { name: "Atlanta", state: "GA", tag: "Most Booked" },
      { name: "Dallas", state: "TX" },
      { name: "Houston", state: "TX" },
      { name: "Austin", state: "TX" },
      { name: "San Antonio", state: "TX" },
      { name: "Miami", state: "FL" },
      { name: "Orlando", state: "FL" },
      { name: "Tampa", state: "FL" },
      { name: "Charlotte", state: "NC", tag: "New" },
      { name: "Raleigh", state: "NC" },
      { name: "Nashville", state: "TN" },
      { name: "Memphis", state: "TN" },
      { name: "Knoxville", state: "TN" },
      { name: "New Orleans", state: "LA" },
      { name: "Charleston", state: "SC" },
    ],
  },
  {
    id: "midwest",
    label: "Midwest",
    cities: [
      { name: "Chicago", state: "IL" },
      { name: "Indianapolis", state: "IN" },
    ],
  },
  {
    id: "northeast",
    label: "Northeast",
    cities: [
      { name: "New York City", state: "NY" },
      { name: "Long Island", state: "NY" },
      { name: "New Jersey", state: "NJ" },
    ],
  },
];

export default function LocationsPage() {
  const [activeRegion, setActiveRegion] = useState<Region>("all");

  const visibleRegions = activeRegion === "all" ? regions : regions.filter((r) => r.id === activeRegion);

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
          <Reveal><p className="section-label">Service Area</p></Reveal>
          <Reveal delay={0.06}>
            <h1 className="mt-5 font-display text-6xl md:text-8xl font-light leading-[0.95] tracking-tight max-w-4xl">
              We come to{" "}
              <span className="italic text-fire-gradient">your city.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-7 font-body text-lg text-white/55 leading-relaxed max-w-xl">
              Currently serving 30+ cities across the United States, West, South, Midwest, and Northeast. New cities launching every quarter.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Quick stats */}
      <div className="border-y border-white/6 bg-dark-800">
        <div className="container-site py-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { v: "30+", l: "Cities" },
            { v: "4", l: "Regions" },
            { v: "20 mi", l: "Free Travel" },
            { v: "300+", l: "Max Guests" },
          ].map((s) => (
            <div key={s.l} className="text-center">
              <p className="font-heading text-3xl text-ember">{s.v}</p>
              <p className="font-body text-xs text-white/40 uppercase tracking-widest mt-0.5">{s.l}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Cities by region */}
      <section className="py-28 bg-dark-900">
        <div className="container-site">
          {/* Region filter */}
          <Reveal>
            <div className="flex flex-wrap gap-3 mb-14">
              {(["all", "west", "south", "midwest", "northeast"] as Region[]).map((r) => (
                <button
                  key={r}
                  onClick={() => setActiveRegion(r)}
                  className={cn(
                    "font-body text-sm px-5 py-2 rounded-full border transition-all duration-200 capitalize",
                    activeRegion === r
                      ? "bg-ember border-ember text-white"
                      : "border-white/12 text-white/50 hover:border-ember/40 hover:text-white"
                  )}
                >
                  {r === "all" ? "All Regions" : r === "northeast" ? "Northeast" : r.charAt(0).toUpperCase() + r.slice(1)}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="space-y-14">
            {visibleRegions.map((region) => (
              <div key={region.id}>
                <Reveal>
                  <div className="flex items-center gap-4 mb-8">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full border border-ember/30 bg-ember/10">
                      <MapPin className="h-4 w-4 text-ember" />
                    </div>
                    <h2 className="font-heading text-2xl tracking-wide">{region.label}</h2>
                    <span className="font-body text-xs text-white/30 border border-white/10 rounded-full px-2.5 py-0.5">
                      {region.cities.length} cities
                    </span>
                  </div>
                </Reveal>

                <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                  {region.cities.map((city, i) => (
                    <Reveal key={`${city.name}-${city.state}`} delay={i * 0.03}>
                      <TiltCard intensity={4}>
                        <div className="card-dark rounded-xl p-4 flex items-center gap-3 hover:border-ember/25 hover:shadow-card-hover transition-all duration-300 group cursor-pointer">
                          <Check className="h-3.5 w-3.5 text-ember/60 shrink-0" />
                          <div className="min-w-0">
                            <p className="font-body text-sm font-medium truncate">{city.name}</p>
                            <p className="font-body text-xs text-white/35">{city.state}</p>
                          </div>
                          {city.tag && (
                            <span className="ml-auto shrink-0 font-body text-[8px] font-semibold tracking-wider uppercase text-ember border border-ember/25 bg-ember/10 rounded-full px-2 py-0.5">
                              {city.tag}
                            </span>
                          )}
                        </div>
                      </TiltCard>
                    </Reveal>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <Reveal delay={0.2} className="mt-12">
            <div className="rounded-2xl border border-ember/20 bg-ember/5 p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <Zap className="h-5 w-5 text-ember shrink-0" />
              <div className="flex-1">
                <p className="font-body text-sm font-semibold">Not in a listed city?</p>
                <p className="font-body text-sm text-white/50 mt-0.5">
                  We may be able to travel to your location for a small fee. We generally serve areas within 1 hour of our office locations.
                </p>
              </div>
              <Link href="/contact" className="btn-ghost shrink-0 text-sm py-2">
                Ask Us
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Travel policy */}
      <section className="py-20 border-t border-white/6 bg-dark-800 relative overflow-hidden">
        <FireOrbs intensity="low" position="center" className="opacity-20" />
        <div className="container-site relative z-10 max-w-3xl mx-auto text-center">
          <Reveal>
            <p className="section-label">Travel Policy</p>
            <h2 className="mt-4 font-display text-4xl font-light">
              First 20 miles are on us.
            </h2>
            <p className="mt-5 font-body text-white/50 leading-relaxed">
              The first 20 miles from our nearest location are complimentary. Beyond that, a $2/mile travel fee applies. For NY/NJ bookings, contact us directly for accurate pricing.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <Link href="/booking" className="btn-primary mt-8 inline-flex">
              Check Availability <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
