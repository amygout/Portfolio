"use client";

import { motion } from "framer-motion";
import ProjectCard, { type Project } from "./ProjectCard";

const PROJECTS: Project[] = [
  {
    slug: "vamo-app",
    title: "Vamo — Samen Sparen App",
    category: "UX/UI Design",
    year: "2026",
    description:
      "Een mobiele app waarmee vrienden en familie eenvoudig samen sparen voor gedeelde doelen — van een weekendje weg tot een festival.",
    coverImage: "/vamo-cover.jpg",
    tags: ["UX Research", "Figma", "Mobile"],
    href: "https://www.behance.net/gallery/250592521/UXUI-Vamo-App-Case-Study",
    objectFit: "contain",
  },
  {
    slug: "gout-de-soleil",
    title: "Gout de Soleil — Merkidentiteit",
    category: "Grafisch Ontwerp",
    year: "2025",
    description:
      "Volledige brandbook voor een luxe mineraal zonnebrandmerk — van merkwaarden en tone of voice tot logo, kleurenpalet en typografie.",
    coverImage: "/gout-de-soleil-cover.jpg",
    tags: ["Branding", "Brandbook"],
    href: "https://www.behance.net/gallery/247983017/Gout-de-Soleil",
    bgColor: "#EDE8E0",
  },
];

export default function ProjectGrid() {
  return (
    <section id="work" className="px-6 sm:px-10 max-w-6xl mx-auto pb-32">
      <div className="mb-12">
        <h2 className="text-3xl sm:text-4xl font-black text-ink tracking-tight">
          Projecten
        </h2>
      </div>

      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 gap-6"
      >
        {PROJECTS.map((project, i) => (
          <motion.div
            key={project.slug}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
