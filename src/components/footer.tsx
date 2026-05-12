import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, Clock } from "lucide-react";

const nav = [
  { label: "Menu & Pricing", href: "/menu" },
  { label: "Service Area", href: "/locations" },
  { label: "Party Estimator", href: "/estimator" },
  { label: "FAQ", href: "/faq" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Book Now", href: "/booking" },
];

const social = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/letshibachi",
    svg: (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@letshibachi",
    svg: (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/letshibachi",
    svg: (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
];

export function Footer() {
  return (
    <footer className="border-t border-white/6 bg-dark-800">
      <div className="container-site py-16 grid gap-12 md:grid-cols-4">
        {/* Brand */}
        <div className="md:col-span-1 space-y-5">
          <Link href="/" className="flex items-center group w-fit">
            <Image
              src="/logo.webp"
              alt="Let's Hibachi"
              width={80}
              height={80}
              className="h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </Link>
          <p className="font-body text-sm text-white/45 leading-relaxed">
            The #1 at-home hibachi experience. 50,000+ parties served across 30+ cities nationwide.
          </p>
          <p className="font-heading text-lg text-ember tracking-wide">More Sake, More Happy</p>
          <div className="flex gap-3 pt-1">
            {social.map(({ label, href, svg }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/50 hover:border-ember/40 hover:text-ember transition-all duration-200"
              >
                {svg}
              </a>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div>
          <p className="section-label mb-5">Navigate</p>
          <ul className="space-y-3">
            {nav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="font-body text-sm text-white/50 hover:text-white transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <p className="section-label mb-5">Contact</p>
          <div className="space-y-4">
            <a href="tel:8336677253" className="flex items-start gap-3 group">
              <Phone className="h-4 w-4 text-ember mt-0.5 shrink-0" />
              <div>
                <p className="font-body text-sm text-white/70 group-hover:text-white transition-colors">(833) 667-7253</p>
                <p className="font-body text-xs text-white/30">(833) MOR-SAKE</p>
              </div>
            </a>
            <a href="sms:8326592121" className="flex items-start gap-3 group">
              <Phone className="h-4 w-4 text-ember mt-0.5 shrink-0" />
              <div>
                <p className="font-body text-sm text-white/70 group-hover:text-white transition-colors">(832) 659-2121</p>
                <p className="font-body text-xs text-white/30">Text for quickest reply</p>
              </div>
            </a>
            <a href="mailto:questions@letshibachi.com" className="flex items-start gap-3 group">
              <Mail className="h-4 w-4 text-ember mt-0.5 shrink-0" />
              <p className="font-body text-sm text-white/70 group-hover:text-white transition-colors break-all">
                questions@letshibachi.com
              </p>
            </a>
          </div>
        </div>

        {/* Hours */}
        <div>
          <p className="section-label mb-5">Hours</p>
          <div className="flex items-start gap-3">
            <Clock className="h-4 w-4 text-ember mt-0.5 shrink-0" />
            <div className="space-y-1">
              <p className="font-body text-sm text-white/70">Monday – Sunday</p>
              <p className="font-body text-sm text-ember font-medium">9 AM – 9 PM</p>
              <p className="font-body text-xs text-white/35 mt-2 leading-relaxed">
                24/7 online booking available. We respond to inquiries within 24 hours.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="container-site py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-xs text-white/25">
            © {new Date().getFullYear()} Let&apos;s Hibachi. All rights reserved. Founded 2017.
          </p>
          <p className="font-body text-xs text-white/15">
            The #1 private hibachi experience nationwide
          </p>
        </div>
      </div>
    </footer>
  );
}
