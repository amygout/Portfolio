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
    <section
      id="about"
      className="bg-paper-2"
      style={{
        paddingTop: "var(--section-gap)",
        paddingBottom: "var(--section-gap)",
      }}
    >
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "var(--space-2xl)",
            alignItems: "start",
          }}
          className="about-grid"
        >
          {/* left: head + bio */}
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-xl)" }}>
            <div>
              <h2
                className="font-display text-ink"
                style={{ fontSize: "var(--text-section)", margin: 0, maxWidth: "24ch" }}
              >
                Over mij
              </h2>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-md)" }}>
              <p
                className="text-ink"
                style={{ fontSize: "var(--text-lead)", lineHeight: 1.55, maxWidth: "52ch" }}
              >
                26 jaar, geboren in Zwitserland, opgegroeid in Nigtevecht, en inmiddels vijf jaar helemaal thuis in Amsterdam. Ik ben product designer met een achtergrond in grafisch ontwerp en een hoofd dat nooit stopt met vragen stellen.
              </p>
              <p
                className="text-muted"
                style={{ fontSize: "var(--text-md)", lineHeight: 1.65, maxWidth: "52ch" }}
              >
                Als ik een billboard of website zie, denk ik meteen: waarom déze keuze? Wat wil dit eigenlijk zeggen? Die nieuwsgierigheid bracht me van grafisch ontwerp naar UX/UI design, de plek waar visueel denken en empathie voor de gebruiker samenkomen.
              </p>
            </div>

            <a
              href="#contact"
              className="text-accent"
              style={{
                fontSize: "var(--text-sm)",
                fontWeight: 600,
                textDecoration: "underline",
                textUnderlineOffset: "0.2em",
                display: "inline-flex",
                alignItems: "center",
                gap: "var(--space-xs)",
                width: "fit-content",
                transition: `opacity var(--dur-short) var(--ease-out)`,
              }}
            >
              Neem contact op
            </a>
          </div>

          {/* right: skills */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "var(--space-lg)",
              paddingTop: "var(--space-xs)",
            }}
          >
            <span
              className="text-muted"
              style={{ fontSize: "var(--text-sm)", fontWeight: 500 }}
            >
              Vaardigheden
            </span>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                display: "flex",
                flexDirection: "column",
                gap: 0,
              }}
            >
              {SKILLS.map((skill) => (
                <li
                  key={skill}
                  className="text-ink"
                  style={{
                    fontSize: "var(--text-lead)",
                    fontFamily: "var(--font-display)",
                    fontWeight: 600,
                    letterSpacing: "var(--tracking-display)",
                    lineHeight: 1.2,
                    padding: "var(--space-sm) 0",
                    borderBottom: "1px solid var(--color-rule)",
                  }}
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>

    </section>
  );
}
