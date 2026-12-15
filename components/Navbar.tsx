"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";

const navLinks = [
  { label: "Werk", href: "#work" },
  { label: "Over mij", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const backdropOpacity = useTransform(scrollY, [0, 80], [0.55, 1]);

  useEffect(() => {
    const unsub = scrollY.on("change", (v) => setScrolled(v > 20));
    return unsub;
  }, [scrollY]);

  return (
    <header
      className="fixed top-0 left-0 right-0"
      style={{ zIndex: "var(--z-sticky-nav)" }}
    >
      <motion.div
        style={{
          opacity: backdropOpacity,
          backgroundColor: "oklch(98.5% 0.005 72 / 0.90)",
          borderBottom: "1px solid var(--color-rule)",
        }}
        className="absolute inset-0 backdrop-blur-sm"
      />

      <nav
        className="relative container flex items-center justify-between"
        style={{ height: "64px" }}
      >
        <Link
          href="/"
          className="flex items-center gap-1 group"
          aria-label="Amy Gout — naar boven"
        >
          <span
            className="font-display leading-none select-none"
            style={{ fontSize: "1.05rem" }}
          >
            Amy Gout
          </span>
          <motion.span
            className="inline-block rounded-full"
            style={{
              width: "6px",
              height: "6px",
              background: "var(--color-accent)",
              marginBottom: "10px",
            }}
            animate={{ scale: [1, 1.4, 1] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
          />
        </Link>

        <ul className="hidden sm:flex items-center" style={{ gap: "var(--space-2xl)" }}>
          {navLinks.map(({ label, href }) => (
            <li key={label}>
              <Link
                href={href}
                className="nav-underline text-muted"
                style={{
                  fontSize: "var(--text-sm)",
                  fontWeight: 500,
                  transition: `color var(--dur-short) var(--ease-out)`,
                }}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
