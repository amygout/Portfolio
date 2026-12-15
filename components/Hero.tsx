"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";

const ease = [0.16, 1, 0.3, 1] as const;

const PROJECTS = [
  {
    n: "01",
    title: "Vamo",
    label: "UX/UI Design",
    year: "2026",
    href: "https://www.behance.net/gallery/250592521/UXUI-Vamo-App-Case-Study",
    external: true,
  },
  {
    n: "02",
    title: "Gout de Soleil",
    label: "Merkidentiteit",
    year: "2025",
    href: "https://www.behance.net/gallery/247983017/Gout-de-Soleil",
    external: true,
  },
  {
    n: "03",
    title: "Project",
    label: "Binnenkort",
    year: "2026",
    href: "#work",
    external: false,
  },
];

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();

  // Portrait: zooms in slightly as user scrolls — creates foreground depth
  const portraitScale = useTransform(
    scrollY,
    [0, 800],
    shouldReduceMotion ? [1, 1] : [1.0, 1.1]
  );

  // Hero text: drifts up and fades as user scrolls past
  const indexY = useTransform(
    scrollY,
    [0, 700],
    shouldReduceMotion ? [0, 0] : [0, -60]
  );
  const indexOpacity = useTransform(
    scrollY,
    [0, 600],
    shouldReduceMotion ? [1, 1] : [1, 0]
  );

  return (
    <section className="hero-grid">
      {/* portrait — fade in, then scroll-driven scale for depth */}
      <motion.div
        className="hero-portrait"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease }}
      >
        <div
          data-slot="portrait"
          data-alt="Portretfoto van Amy Gout"
          style={{ position: "absolute", inset: 0, borderRadius: 0 }}
        >
          <motion.div
            style={{
              position: "absolute",
              inset: 0,
              scale: portraitScale,
              transformOrigin: "50% 25%",
            }}
          >
            <img
              src="/amy-gout.jpg"
              alt="Amy Gout"
              width={800}
              height={1000}
              fetchPriority="high"
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center top",
              }}
            />
          </motion.div>
        </div>
      </motion.div>

      {/* index — drifts up + fades as user scrolls past the hero */}
      <motion.div
        className="hero-index"
        style={{ y: indexY, opacity: indexOpacity }}
      >
        {/* head */}
        <div>
          <h1 className="font-display text-ink" style={{ fontSize: "var(--text-display)" }}>
            <motion.span
              style={{ display: "block" }}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28, ease }}
            >
              Product designer
            </motion.span>
          </h1>
        </div>

        {/* project index */}
        <div>
          <motion.div
            style={{ borderTop: "1px solid var(--color-rule)", marginBottom: 0, transformOrigin: "left" }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.52, ease }}
          />
          <ol style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {PROJECTS.map((p, i) => (
              <li key={p.n} style={{ borderBottom: "1px solid var(--color-rule)" }}>
                <motion.a
                  href={p.href}
                  target={p.external ? "_blank" : undefined}
                  rel={p.external ? "noopener noreferrer" : undefined}
                  className="project-row text-ink"
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    gap: "var(--space-lg)",
                    padding: "var(--space-md) 0",
                    textDecoration: "none",
                  }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.58 + i * 0.1, ease }}
                >
                  <span
                    className="text-accent"
                    style={{ fontSize: "var(--text-sm)", fontWeight: 600, minWidth: "2ch", flexShrink: 0 }}
                  >
                    {p.n}
                  </span>
                  <span
                    className="font-display"
                    style={{ flex: 1, fontSize: "var(--text-lead)", lineHeight: 1.3 }}
                  >
                    {p.title}
                  </span>
                  <span className="text-muted" style={{ fontSize: "var(--text-sm)", fontWeight: 500, flexShrink: 0 }}>
                    {p.label}
                  </span>
                  <span className="text-muted" style={{ fontSize: "var(--text-sm)", flexShrink: 0 }}>
                    {p.year}
                  </span>
                </motion.a>
              </li>
            ))}
          </ol>
        </div>

        {/* availability + action */}
        <motion.div
          style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "var(--space-xl)" }}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.9, ease }}
        >
          <span className="text-muted" style={{ fontSize: "var(--text-sm)", fontWeight: 500 }}>
            Beschikbaar voor een vaste rol of samenwerking
          </span>
          <Link
            href="#contact"
            className="cta-primary"
            style={{
              display: "inline-flex",
              alignItems: "center",
              background: "var(--color-ink)",
              color: "var(--color-accent-ink)",
              borderRadius: "var(--radius-pill)",
              padding: "12px 28px",
              fontSize: "var(--text-sm)",
              fontWeight: 600,
              textDecoration: "none",
              letterSpacing: "0.01em",
            }}
          >
            Neem contact op
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
