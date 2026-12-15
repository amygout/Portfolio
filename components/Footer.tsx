export default function Footer() {
  return (
    <footer
      className="bg-ink"
      style={{
        borderTop: "1px solid oklch(31% 0.022 46)",
        paddingTop: "var(--space-2xl)",
        paddingBottom: "var(--space-2xl)",
      }}
    >
      <div className="container">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "var(--space-lg)",
            flexWrap: "wrap",
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: "var(--text-sm)",
              color: "var(--color-muted)",
            }}
          >
            &copy; 2026 Amy Gout
          </p>
          <nav
            aria-label="Footer navigatie"
            style={{ display: "flex", gap: "var(--space-xl)" }}
          >
            <a
              href="https://www.linkedin.com/in/amy-gout"
              target="_blank"
              rel="noopener noreferrer"
              className="hover-light"
              style={{
                fontSize: "var(--text-sm)",
                fontWeight: 500,
                color: "var(--color-muted)",
                textDecoration: "none",
              }}
            >
              LinkedIn
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
