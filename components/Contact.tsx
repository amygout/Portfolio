"use client";

import { motion } from "framer-motion";
import { Mail, Download } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="bg-ink text-background px-6 sm:px-10 py-24">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="font-heading text-3xl sm:text-4xl font-black tracking-tight mb-4">
            Laten we samenwerken.
          </h2>
          <p className="text-stone-400 text-lg mb-10 max-w-xl">
            Beschikbaar voor een vaste rol als designer of creatieve samenwerkingen.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="mailto:amygout@live.nl"
              className="inline-flex items-center gap-2 bg-background text-ink px-6 py-3 rounded-full text-sm font-semibold hover:bg-stone-200 transition-colors duration-200"
            >
              <Mail size={16} />
              Stuur een e-mail
            </a>
            <a
              href="/amy-gout-cv.pdf"
              download
              className="inline-flex items-center gap-2 border border-stone-700 text-background px-6 py-3 rounded-full text-sm font-semibold hover:bg-stone-800 transition-colors duration-200"
            >
              <Download size={16} />
              Download cv
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
