"use client";

import { motion } from "framer-motion";

const PROJECTS = [
  {
    n: "01",
    title: "Een app om samen te sparen naar een gezamenlijk doel.",
    category: "Vamo",
    meta: "UX/UI Design · 2026",
    href: "https://www.behance.net/gallery/250592521/UXUI-Vamo-App-Case-Study",
    coverImage: "/vamo-cover.jpg",
    objectFit: "contain" as const,
    bgColor: "var(--color-paper-2)",
  },
  {
    n: "02",
    title: "Een visuele identiteit voor een artisanaal zonnecrème-merk.",
    category: "Gout de Soleil",
    meta: "Merkidentiteit · 2025",
    href: "https://www.behance.net/gallery/247983017/Gout-de-Soleil",
    coverImage: "/gout-de-soleil-cover.jpg",
    objectFit: "cover" as const,
    bgColor: "var(--color-paper-3)",
  },
];

export default function ProjectGrid() {
  return (
    <section
      id="work"
      className="bg-paper"
      style={{ paddingTop: "var(--section-gap)", paddingBottom: "var(--section-gap)" }}
    >
      <div className="container">
        {/* section head */}
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            justifyContent: "space-between",
            borderBottom: "1px solid var(--color-rule)",
            paddingBottom: "var(--space-lg)",
            marginBottom: "var(--space-2xl)",
          }}
        >
          <h2
            className="font-display text-ink"
            style={{ fontSize: "var(--text-section)", margin: 0 }}
          >
            Mijn werk
          </h2>
          <span className="text-muted" style={{ fontSize: "var(--text-sm)", fontWeight: 500 }}>
            {PROJECTS.length} projecten
          </span>
        </div>

        {/* 2-column project grid */}
        <div className="project-grid-2col">
          {PROJECTS.map((p, i) => (
            <motion.article
              key={p.n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="project-card-link"
                style={{ display: "block", textDecoration: "none" }}
              >
                {/* cover image */}
                <div
                  data-slot={`project-${i + 1}`}
                  style={{
                    position: "relative",
                    aspectRatio: "4/3",
                    borderRadius: "var(--radius-card)",
                    background: p.bgColor,
                    overflow: "hidden",
                  }}
                >
                  <img
                    src={p.coverImage}
                    alt={p.title}
                    loading={i === 0 ? undefined : "lazy"}
                    fetchPriority={i === 0 ? "high" : undefined}
                    width={800}
                    height={600}
                    style={{
                      position: "absolute",
                      inset: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: p.objectFit,
                      transition: `transform var(--dur-long) var(--ease-out)`,
                    }}
                    className="project-cover-img"
                  />
                  {/* hover overlay */}
                  <div className="project-cover-overlay">
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        background: "var(--color-accent-ink)",
                        color: "var(--color-ink)",
                        borderRadius: "var(--radius-pill)",
                        padding: "10px 24px",
                        fontSize: "var(--text-sm)",
                        fontWeight: 600,
                        letterSpacing: "0.01em",
                      }}
                    >
                      Bekijk case study
                    </span>
                  </div>
                </div>

                {/* text below */}
                <div style={{ marginTop: "var(--space-lg)" }}>
                  <p
                    className="text-ink"
                    style={{
                      fontSize: "var(--text-lead)",
                      lineHeight: 1.4,
                      margin: 0,
                    }}
                  >
                    {p.title}
                  </p>
                  <p
                    className="text-muted"
                    style={{
                      fontSize: "var(--text-sm)",
                      fontWeight: 500,
                      marginTop: "var(--space-xs)",
                    }}
                  >
                    {p.category} · {p.meta}
                  </p>
                </div>
              </a>
            </motion.article>
          ))}

          {/* placeholder 3rd project */}
          <div style={{ opacity: 0.4 }}>
            <div
              style={{
                aspectRatio: "4/3",
                borderRadius: "var(--radius-card)",
                background: "var(--color-paper-2)",
                border: "1px dashed var(--color-rule)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span className="text-muted" style={{ fontSize: "var(--text-sm)", fontWeight: 500 }}>
                Binnenkort
              </span>
            </div>
            <div style={{ marginTop: "var(--space-lg)" }}>
              <p className="text-muted" style={{ fontSize: "var(--text-lead)", lineHeight: 1.4, margin: 0 }}>
                Project in voorbereiding
              </p>
              <p className="text-muted" style={{ fontSize: "var(--text-sm)", fontWeight: 500, marginTop: "var(--space-xs)" }}>
                2026
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
