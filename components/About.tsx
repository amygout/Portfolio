"use client";

import { motion } from "framer-motion";

const SKILLS = [
  "UX Onderzoek",
  "Wireframing",
  "Prototyping",
  "Merkidentiteit",
  "Typografie",
  "Figma",
  "Adobe Creative Suite",
];

export default function About() {
  return (
    <section id="about" className="px-6 sm:px-10 max-w-6xl mx-auto py-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16 items-start"
      >
        {/* Photo */}
        <div className="lg:col-span-1">
          <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-stone-200">
            <img
              src="/amy-gout.jpg"
              alt="Amy Gout"
              className="w-full h-full object-cover object-top"
              style={{ filter: "grayscale(1)" }}
            />
          </div>
        </div>

        {/* Text */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          <div>
            <h2 className="text-3xl sm:text-4xl font-black text-ink tracking-tight mb-6">
              Hi, ik ben Amy Gout.
            </h2>
            <p className="text-lg text-ink-muted leading-relaxed mb-4">
              Een 25-jarige junior UX-designer. Mijn kracht ligt in het vertalen van complexe vraagstukken naar heldere, gebruiksvriendelijke ontwerpen — van het eerste onderzoek tot het definitieve product.
            </p>
            <p className="text-lg text-ink-muted leading-relaxed">
              Met een oog voor detail en een passie voor visuele logica maak ik ontwerpen die niet alleen mooi zijn, maar ook echt werken voor de mensen die ze gebruiken.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold text-ink-muted tracking-widest uppercase mb-4">
              Vaardigheden
            </p>
            <div className="flex flex-wrap gap-2">
              {SKILLS.map((skill) => (
                <span
                  key={skill}
                  className="text-sm font-medium text-ink bg-stone-100 px-3 py-1.5 rounded-full"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center text-sm font-semibold text-ink hover:text-accent transition-colors duration-200 w-fit"
          >
            Get in touch →
          </a>
        </div>
      </motion.div>
    </section>
  );
}
