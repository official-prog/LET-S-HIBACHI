"use client";

import { useState } from "react";
import { ArrowRight, Phone, Mail, Clock, MessageSquare, Check } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { FireOrbs } from "@/components/fire-orbs";
import { cn } from "@/lib/utils";

const topics = ["General Question", "Booking Inquiry", "Corporate Event", "Issue / Complaint", "Other"];

type FormState = "idle" | "loading" | "success";

export default function ContactPage() {
  const [formState, setFormState] = useState<FormState>("idle");

  const handleSubmit = async (e: { preventDefault(): void }) => {
    e.preventDefault();
    setFormState("loading");
    await new Promise((r) => setTimeout(r, 1400));
    setFormState("success");
  };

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
          <Reveal><p className="section-label">Contact</p></Reveal>
          <Reveal delay={0.06}>
            <h1 className="mt-5 font-display text-6xl md:text-8xl font-light leading-[0.95] tracking-tight max-w-3xl">
              We&apos;re here{" "}
              <span className="italic text-fire-gradient">7 days a week.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-7 font-body text-lg text-white/55 leading-relaxed max-w-xl">
              Questions, booking inquiries, corporate events, or anything else, reach out and we&apos;ll respond within 24 hours.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Contact info + Form */}
      <section className="py-28 border-t border-white/6 bg-dark-800">
        <div className="container-site">
          <div className="grid gap-12 md:grid-cols-12 items-start">

            {/* Contact details */}
            <div className="md:col-span-4 space-y-6">
              {/* Phone */}
              <Reveal>
                <div className="card-dark rounded-2xl p-6 space-y-4">
                  <p className="section-label">Call or Text</p>
                  <a href="tel:8336677253" className="flex items-start gap-4 group">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ember/10 border border-ember/20 text-ember">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-body font-semibold group-hover:text-ember transition-colors">(833) 667-7253</p>
                      <p className="font-body text-xs text-white/35 mt-0.5">(833) MOR-SAKE</p>
                    </div>
                  </a>
                  <div className="hairline" />
                  <a href="sms:8326592121" className="flex items-start gap-4 group">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ember/10 border border-ember/20 text-ember">
                      <MessageSquare className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-body font-semibold group-hover:text-ember transition-colors">(832) 659-2121</p>
                      <p className="font-body text-xs text-white/35 mt-0.5">Text for quickest reply</p>
                    </div>
                  </a>
                </div>
              </Reveal>

              {/* Email */}
              <Reveal delay={0.06}>
                <div className="card-dark rounded-2xl p-6">
                  <p className="section-label mb-4">Email</p>
                  <a href="mailto:questions@letshibachi.com" className="flex items-start gap-4 group">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ember/10 border border-ember/20 text-ember">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-body font-semibold group-hover:text-ember transition-colors break-all text-sm">
                        questions@letshibachi.com
                      </p>
                      <p className="font-body text-xs text-white/35 mt-0.5">Reply within 24 hours</p>
                    </div>
                  </a>
                </div>
              </Reveal>

              {/* Hours */}
              <Reveal delay={0.1}>
                <div className="card-dark rounded-2xl p-6">
                  <p className="section-label mb-4">Hours</p>
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ember/10 border border-ember/20 text-ember">
                      <Clock className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-body font-semibold">Monday – Sunday</p>
                      <p className="font-body text-ember font-semibold">9 AM – 9 PM</p>
                      <p className="font-body text-xs text-white/35 mt-1 leading-relaxed">
                        24/7 online booking available at any time
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* Existing customers note */}
              <Reveal delay={0.14}>
                <div className="rounded-2xl border border-white/8 bg-white/2 p-5">
                  <p className="font-body text-xs text-white/40 leading-relaxed">
                    <span className="text-white/70 font-semibold">Already booked?</span> Please contact your local reservations manager directly for event changes or day-of questions.
                  </p>
                </div>
              </Reveal>
            </div>

            {/* Form */}
            <div className="md:col-span-8">
              <Reveal>
                <h2 className="font-display text-4xl font-light">Send us a message</h2>
                <p className="mt-2 font-body text-sm text-white/45">We respond to every message within 24 hours.</p>
              </Reveal>

              {formState === "success" ? (
                <Reveal className="mt-8">
                  <div className="rounded-2xl border border-ember/30 bg-ember/5 p-10 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-ember/20 border border-ember/30">
                      <Check className="h-5 w-5 text-ember" />
                    </div>
                    <h3 className="mt-5 font-display text-3xl">Message Sent!</h3>
                    <p className="mt-3 font-body text-white/55 max-w-xs mx-auto">
                      We&apos;ll get back to you within 24 hours. You can also reach us faster by text at (832) 659-2121.
                    </p>
                  </div>
                </Reveal>
              ) : (
                <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <CField label="Full Name"><input required maxLength={120} type="text" name="name" className={iCls} placeholder="Your full name" /></CField>
                    <CField label="Email"><input required maxLength={255} type="email" name="email" className={iCls} placeholder="your@email.com" /></CField>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <CField label="Phone"><input maxLength={30} type="tel" name="phone" className={iCls} placeholder="+1 (555) 000-0000" /></CField>
                    <CField label="City & State"><input maxLength={100} type="text" name="city" className={iCls} placeholder="Atlanta, GA" /></CField>
                  </div>
                  <CField label="Have you already booked a party?">
                    <select name="booked" className={cn(iCls, "cursor-pointer")}>
                      <option value="no">No, I&apos;m inquiring</option>
                      <option value="yes">Yes, I have a booking</option>
                    </select>
                  </CField>
                  <CField label="Topic">
                    <select required name="topic" className={cn(iCls, "cursor-pointer")}>
                      <option value="">Select a topic</option>
                      {topics.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </CField>
                  <CField label="Message">
                    <textarea required rows={5} maxLength={2000} name="message" className={cn(iCls, "resize-none")} placeholder="Tell us what you need..." />
                  </CField>

                  <button
                    type="submit"
                    disabled={formState === "loading"}
                    className="btn-primary disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {formState === "loading" ? "Sending…" : (<>Send Message <ArrowRight className="h-4 w-4" /></>)}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

const iCls = "w-full rounded-xl border border-white/10 bg-dark-700 px-4 py-3 text-sm text-cream placeholder:text-white/25 focus:outline-none focus:border-ember/50 focus:ring-1 focus:ring-ember/20 transition-all duration-200";

function CField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="font-body text-[10px] font-semibold tracking-[0.15em] text-white/40 uppercase">{label}</span>
      <div className="mt-2">{children}</div>
    </label>
  );
}
