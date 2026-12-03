"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-16">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 py-24 w-full">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl"
        >
          <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight text-ink leading-[1.05] mb-8">
            Junior UX-designer.
          </h1>
          <p className="text-lg sm:text-xl text-ink-muted leading-relaxed max-w-2xl mb-10">
            Ik ben Amy Gout — ik vertaal complexe vraagstukken naar heldere, gebruiksvriendelijke ervaringen.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="#work"
              className="inline-flex items-center gap-2 bg-ink text-background px-6 py-3 rounded-full text-sm font-semibold hover:bg-ink/90 transition-colors duration-200"
            >
              Bekijk mijn werk
            </Link>
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 border border-stone-300 text-ink px-6 py-3 rounded-full text-sm font-semibold hover:bg-stone-100 transition-colors duration-200"
            >
              Neem contact op
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
