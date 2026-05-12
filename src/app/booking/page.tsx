"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Flame, Users, Calendar, MapPin, Phone, MessageSquare } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { FireOrbs } from "@/components/fire-orbs";
import { cn } from "@/lib/utils";

const guestRanges = ["10–15 guests", "16–20 guests", "21–30 guests", "31–50 guests", "51–100 guests", "100+ guests"];
const eventTypeOptions = [
  "Birthday Party", "Corporate Event", "Bachelorette / Bachelor",
  "Family Gathering", "Anniversary / Date Night", "Holiday Party", "Other",
];

const included = [
  "Professional hibachi chef",
  "Portable teppanyaki grill",
  "2 protein selections per guest",
  "Fried rice, vegetables & salad",
  "Signature Yum Yum sauce",
  "Sake for guests 21+",
  "Live entertainment & tricks",
  "Full setup & cleanup",
];

type FormState = "idle" | "loading" | "success";

export default function BookingPage() {
  const [formState, setFormState] = useState<FormState>("idle");

  const handleSubmit = async (e: { preventDefault(): void; currentTarget: HTMLFormElement }) => {
    e.preventDefault();
    setFormState("loading");
    await new Promise((r) => setTimeout(r, 1500));
    setFormState("success");
  };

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
          <Reveal><p className="section-label">Book Your Event</p></Reveal>
          <Reveal delay={0.06}>
            <h1 className="mt-5 font-display text-5xl md:text-7xl font-light leading-[0.95] tracking-tight max-w-3xl">
              Let&apos;s make your{" "}
              <span className="italic text-fire-gradient">event unforgettable.</span>
            </h1>
          </Reveal>
        </div>
      </section>

      {/* Pricing reminder */}
      <div className="border-y border-white/6 bg-dark-800">
        <div className="container-site py-5">
          <div className="flex flex-wrap items-center gap-6 text-sm font-body text-white/50">
            <span className="flex items-center gap-2"><Flame className="h-4 w-4 text-ember" /> Adults: <strong className="text-ember">$60/person</strong></span>
            <span className="flex items-center gap-2"><Users className="h-4 w-4 text-ember" /> Children (5–12): <strong className="text-ember">$30/child</strong></span>
            <span className="flex items-center gap-2"><Check className="h-4 w-4 text-ember" /> Under 5: <strong className="text-ember">Free</strong></span>
            <span className="flex items-center gap-2 text-white/35">$600 minimum · First 20 miles free</span>
            <Link href="/estimator" className="ml-auto text-ember hover:underline text-xs flex items-center gap-1">
              Party Estimator <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>

      {/* Form + Sidebar */}
      <section className="py-24 bg-dark-900 relative overflow-hidden">
        <FireOrbs intensity="low" position="center" className="opacity-18" />
        <div className="container-site relative z-10">
          <div className="grid gap-12 md:grid-cols-12 items-start">

            {/* Form */}
            <div className="md:col-span-7">
              <Reveal>
                <h2 className="font-display text-4xl font-light">Event Request Form</h2>
                <p className="mt-2 font-body text-sm text-white/45">
                  We&apos;ll confirm within 24 hours. No payment required today.
                </p>
              </Reveal>

              {formState === "success" ? (
                <Reveal className="mt-10">
                  <div className="rounded-2xl border border-ember/30 bg-ember/5 p-10 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-ember/20 border border-ember/30">
                      <Check className="h-6 w-6 text-ember" />
                    </div>
                    <h3 className="mt-6 font-display text-3xl">Request Received!</h3>
                    <p className="mt-3 font-body text-white/55 max-w-sm mx-auto leading-relaxed">
                      We&apos;ll reach out within 24 hours to confirm availability, finalize your menu, and lock in your date.
                    </p>
                    <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
                      <a href="tel:8336677253" className="btn-primary justify-center">
                        Call (833) 667-7253
                      </a>
                      <a href="sms:8326592121" className="btn-ghost justify-center">
                        Text for Faster Reply
                      </a>
                    </div>
                  </div>
                </Reveal>
              ) : (
                <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <BField label="First Name"><input required maxLength={80} type="text" name="firstName" className={iCls} placeholder="First name" /></BField>
                    <BField label="Last Name"><input required maxLength={80} type="text" name="lastName" className={iCls} placeholder="Last name" /></BField>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <BField label="Email"><input required maxLength={255} type="email" name="email" className={iCls} placeholder="your@email.com" /></BField>
                    <BField label="Phone"><input required maxLength={30} type="tel" name="phone" className={iCls} placeholder="+1 (555) 000-0000" /></BField>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <BField label="Event Date"><input required type="date" name="date" className={iCls} /></BField>
                    <BField label="Number of Guests">
                      <select required name="guests" className={cn(iCls, "cursor-pointer")}>
                        <option value="">Select range</option>
                        {guestRanges.map((g) => <option key={g} value={g}>{g}</option>)}
                      </select>
                    </BField>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <BField label="Event Type">
                      <select required name="eventType" className={cn(iCls, "cursor-pointer")}>
                        <option value="">Select type</option>
                        {eventTypeOptions.map((t) => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </BField>
                    <BField label="City & State"><input required maxLength={100} type="text" name="city" className={iCls} placeholder="Atlanta, GA" /></BField>
                  </div>
                  <BField label="Event Address / Venue (optional)">
                    <input maxLength={200} type="text" name="address" className={iCls} placeholder="123 Main St, backyard, rooftop, venue..." />
                  </BField>
                  <BField label="Protein Preferences (optional)">
                    <input maxLength={200} type="text" name="proteins" className={iCls} placeholder="e.g. Chicken, Shrimp, Filet Mignon upgrade..." />
                  </BField>
                  <BField label="Dietary Restrictions / Notes (optional)">
                    <textarea rows={4} maxLength={1000} name="notes" className={cn(iCls, "resize-none")} placeholder="Dietary needs, allergies, special requests..." />
                  </BField>

                  <button
                    type="submit"
                    disabled={formState === "loading"}
                    className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {formState === "loading" ? "Submitting…" : (<>Submit Booking Request <ArrowRight className="h-4 w-4" /></>)}
                  </button>
                  <p className="font-body text-xs text-white/25 text-center">
                    No payment required. We confirm within 24 hours.
                  </p>
                </form>
              )}
            </div>

            {/* Sidebar */}
            <Reveal className="md:col-span-5 space-y-5 md:sticky md:top-24" delay={0.1}>
              {/* What's included */}
              <div className="card-dark rounded-2xl p-6">
                <p className="section-label mb-4">What&apos;s Included</p>
                <ul className="space-y-2.5">
                  {included.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="h-3.5 w-3.5 text-ember shrink-0 mt-0.5" />
                      <span className="font-body text-sm text-white/60">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Process */}
              <div className="card-dark rounded-2xl p-6 space-y-4">
                <p className="section-label mb-2">What Happens Next</p>
                {[
                  { Icon: Calendar, t: "Confirmed in 24 hrs", d: "We review and confirm date availability." },
                  { Icon: Users, t: "Chef Assignment", d: "A dedicated chef is assigned to your event." },
                  { Icon: MapPin, t: "Setup Day-of", d: "Chef arrives 10–15 min early, fully equipped." },
                  { Icon: Flame, t: "Enjoy the Show", d: "Relax, the experience has officially begun." },
                ].map(({ Icon, t, d }) => (
                  <div key={t} className="flex gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-ember/10 border border-ember/20 text-ember">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-display text-base font-medium">{t}</p>
                      <p className="font-body text-xs text-white/40 mt-0.5">{d}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Contact shortcut */}
              <div className="card-dark rounded-2xl p-5 space-y-3">
                <p className="section-label">Prefer to Call or Text?</p>
                <a href="tel:8336677253" className="flex items-center gap-3 group hover:text-ember transition-colors">
                  <Phone className="h-4 w-4 text-ember" />
                  <div>
                    <p className="font-body text-sm font-medium">(833) 667-7253</p>
                    <p className="font-body text-xs text-white/35">(833) MOR-SAKE</p>
                  </div>
                </a>
                <a href="sms:8326592121" className="flex items-center gap-3 group hover:text-ember transition-colors">
                  <MessageSquare className="h-4 w-4 text-ember" />
                  <div>
                    <p className="font-body text-sm font-medium">(832) 659-2121</p>
                    <p className="font-body text-xs text-white/35">Text for quickest reply</p>
                  </div>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

const iCls = "w-full rounded-xl border border-white/10 bg-dark-700 px-4 py-3 text-sm text-cream placeholder:text-white/25 focus:outline-none focus:border-ember/50 focus:ring-1 focus:ring-ember/20 transition-all duration-200";

function BField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="font-body text-[10px] font-semibold tracking-[0.15em] text-white/40 uppercase">{label}</span>
      <div className="mt-2">{children}</div>
    </label>
  );
}
