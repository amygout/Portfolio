"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-ink"
      style={{
        paddingTop: "var(--section-gap-l)",
        paddingBottom: "var(--section-gap-l)",
      }}
    >
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="contact-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "var(--space-2xl)",
            alignItems: "end",
          }}
        >
          {/* left: heading */}
          <div>
            <h2
              className="font-display"
              style={{
                fontSize: "var(--text-section)",
                color: "var(--color-accent-ink)",
                margin: 0,
                maxWidth: "24ch",
              }}
            >
              Laten we samenwerken.
            </h2>
            <p
              style={{
                marginTop: "var(--space-lg)",
                fontSize: "var(--text-md)",
                lineHeight: 1.65,
                color: "var(--color-muted)",
                maxWidth: "44ch",
              }}
            >
              Ik ben beschikbaar voor een vaste rol als junior UX-designer of creatieve samenwerking.
            </p>
          </div>

          {/* right: contact details */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "var(--space-md)",
              alignItems: "flex-start",
            }}
          >
            <a
              href="mailto:amygout@live.nl"
              className="hover-accent"
              style={{
                fontSize: "var(--text-lead)",
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                letterSpacing: "var(--tracking-display)",
                color: "var(--color-accent-ink)",
                textDecoration: "underline",
                textUnderlineOffset: "0.2em",
              }}
            >
              amygout@live.nl
            </a>

            <div
              style={{
                display: "flex",
                gap: "var(--space-xl)",
                marginTop: "var(--space-md)",
              }}
            >
              <a
                href="/amy-gout-cv.pdf"
                download
                className="hover-light"
                style={{
                  fontSize: "var(--text-sm)",
                  fontWeight: 500,
                  color: "var(--color-muted)",
                  textDecoration: "underline",
                  textUnderlineOffset: "0.2em",
                }}
              >
                Download cv
              </a>
              <a
                href="https://www.linkedin.com/in/amy-gout"
                target="_blank"
                rel="noopener noreferrer"
                className="hover-light"
                style={{
                  fontSize: "var(--text-sm)",
                  fontWeight: 500,
                  color: "var(--color-muted)",
                  textDecoration: "underline",
                  textUnderlineOffset: "0.2em",
                }}
              >
                LinkedIn
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
