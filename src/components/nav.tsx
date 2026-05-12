"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/menu", label: "Menu" },
  { href: "/locations", label: "Service Area" },
  { href: "/estimator", label: "Party Estimator" },
  { href: "/faq", label: "FAQ" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 80], [0, 0.95]);

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50"
        style={{ backgroundColor: `rgba(4,4,4,${bgOpacity.get()})` }}
      >
        <motion.div
          className="absolute inset-0 backdrop-blur-xl border-b border-white/5"
          style={{ opacity: bgOpacity }}
        />
        <div className="container-site relative flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center group"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <Image
              src="/logo.webp"
              alt="Let's Hibachi"
              width={72}
              height={72}
              className="h-12 w-auto md:h-14 object-contain transition-transform duration-300 group-hover:scale-105"
              priority
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-6">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="font-body text-sm text-white/70 hover:text-white transition-colors duration-200 tracking-wide relative group"
              >
                {l.label}
                <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-ember transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <a href="tel:8336677253" className="font-body text-xs text-white/50 hover:text-ember transition-colors">
              (833) 667-7253
            </a>
            <Link href="/booking" className="btn-primary py-2.5 px-5 text-xs">
              Book Now
            </Link>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden flex items-center justify-center h-10 w-10 text-white/80 hover:text-white"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </motion.header>

      <motion.div
        className="fixed inset-0 z-40 bg-dark-900/98 backdrop-blur-xl flex flex-col justify-center items-center gap-7 lg:hidden"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: open ? 1 : 0, y: open ? 0 : -20, pointerEvents: open ? "auto" : "none" }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Logo in mobile menu */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: open ? 1 : 0, scale: open ? 1 : 0.9 }}
          transition={{ duration: 0.3 }}
          className="mb-2"
        >
          <Image
            src="/logo.webp"
            alt="Let's Hibachi"
            width={100}
            height={100}
            className="h-20 w-auto object-contain"
          />
        </motion.div>

        {links.map((l, i) => (
          <motion.div
            key={l.href}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: open ? 1 : 0, y: open ? 0 : 20 }}
            transition={{ delay: i * 0.05, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link
              href={l.href}
              onClick={() => setOpen(false)}
              className="font-heading text-3xl text-white/80 hover:text-ember transition-colors"
            >
              {l.label.toUpperCase()}
            </Link>
          </motion.div>
        ))}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: open ? 1 : 0, y: open ? 0 : 20 }}
          transition={{ delay: links.length * 0.05, duration: 0.4 }}
          className="flex flex-col items-center gap-3 mt-2"
        >
          <Link href="/booking" onClick={() => setOpen(false)} className="btn-primary">
            Book Now
          </Link>
          <a href="tel:8336677253" className="font-body text-sm text-white/40">
            (833) 667-7253
          </a>
        </motion.div>
      </motion.div>
    </>
  );
}
