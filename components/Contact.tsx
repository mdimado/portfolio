const contactLinks = [
  { label: "mdimad005@gmail.com", href: "mailto:mdimad005@gmail.com", icon: "✉" },
  { label: "LinkedIn", href: "https://linkedin.com/in/mdimad005", icon: "↗" },
  { label: "GitHub", href: "https://github.com/mdimad005", icon: "⌥" },
  { label: "+91 905 281 2005", href: "tel:+919052812005", icon: "◎" },
];

export default function Contact() {
  return (
    <section
      id="contact"
      style={{
        borderTop: "1px solid var(--border)",
        padding: "7rem 3rem",
        textAlign: "center",
      }}
    >
      <div className="reveal">
        <p className="section-label" style={{ justifyContent: "center", display: "flex" }}>
          // 04 · contact
        </p>
        <h2
          style={{
            fontSize: "clamp(2.2rem, 5vw, 4rem)",
            fontWeight: 800,
            letterSpacing: "-0.025em",
            lineHeight: 1.05,
            maxWidth: 700,
            margin: "0 auto 1.5rem",
          }}
        >
          Let&apos;s work{" "}
          <span style={{ color: "var(--orange)" }}>together.</span>
        </h2>
        <p
          style={{
            fontFamily: "var(--font-mono), monospace",
            fontSize: "0.86rem",
            color: "var(--text-dim)",
            maxWidth: 480,
            margin: "0 auto 2.8rem",
            lineHeight: 1.85,
          }}
        >
          Open to security engineering, software development, and research
          roles. Currently a final-year CS student at CBIT Hyderabad.
          <br />
          <span style={{ color: "var(--text-muted)" }}>
            Remote-friendly · India-based · Available Jun 2026
          </span>
        </p>

        <div
          style={{
            display: "flex",
            gap: "1.8rem",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          {contactLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="ul-link"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.4rem",
              }}
            >
              <span style={{ color: "var(--orange)" }}>{l.icon}</span>
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
