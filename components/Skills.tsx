const skillGroups = [
  {
    title: "Languages",
    items: ["Python", "Go", "JavaScript", "Java", "Bash", "SQL"],
  },
  {
    title: "Security",
    items: ["OSS-Fuzz", "Snyk", "Grype", "CVE Analysis", "Fuzz Testing", "PKI / x509", "mTLS", "OAuth2"],
  },
  {
    title: "Cloud & Infra",
    items: ["Docker", "Kubernetes", "AWS", "GitHub Actions", "CI/CD", "Nginx"],
  },
  {
    title: "Protocols & Systems",
    items: ["IPP", "USB (libusb)", "CUPS", "gRPC", "REST APIs"],
  },
  {
    title: "Tools & Frameworks",
    items: ["React", "Next.js", "FastAPI", "Node.js", "PostgreSQL", "Redis"],
  },
  {
    title: "Open Source",
    items: ["O-RAN SC", "Linux Foundation", "GSoC 2025", "OpenPrinting", "Hacktoberfest"],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      style={{ maxWidth: 1100, margin: "0 auto", padding: "0 3rem 7rem" }}
    >
      <div className="reveal">
        <p className="section-label">// 03 · skills</p>
        <h2
          style={{
            fontSize: "clamp(2rem, 4vw, 3rem)",
            fontWeight: 800,
            letterSpacing: "-0.02em",
            marginBottom: "2.5rem",
            lineHeight: 1.1,
          }}
        >
          What I work with.
        </h2>
      </div>

      <div
        className="reveal"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "1px",
          background: "var(--border)",
          border: "1px solid var(--border)",
        }}
      >
        {skillGroups.map((group) => (
          <div
            key={group.title}
            style={{
              background: "var(--surface)",
              padding: "1.8rem",
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-mono), monospace",
                fontSize: "0.72rem",
                color: "var(--orange)",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                marginBottom: "1.1rem",
              }}
            >
              {group.title}
            </div>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}
            >
              {group.items.map((item) => (
                <div
                  key={item}
                  style={{
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: "0.8rem",
                    color: "var(--text-dim)",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.6rem",
                  }}
                >
                  <span style={{ color: "var(--orange)", fontSize: "0.65rem" }}>
                    ▸
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Leadership bar */}
      <div
        className="reveal"
        style={{
          marginTop: "1px",
          border: "1px solid var(--border)",
          borderTop: "none",
          padding: "1.5rem 1.8rem",
          background: "var(--surface)",
          display: "flex",
          alignItems: "center",
          gap: "2rem",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-mono), monospace",
            fontSize: "0.72rem",
            color: "var(--orange)",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            flexShrink: 0,
          }}
        >
          Leadership
        </div>
        <div
          style={{
            fontSize: "0.84rem",
            color: "var(--text-dim)",
            lineHeight: 1.6,
          }}
        >
          <strong style={{ color: "var(--text)", fontWeight: 600 }}>
            CBIT Open Source Community — Vice President
          </strong>{" "}
          (Jan 2023 – Nov 2025) · Led Hacktoberfest website (10,000+ visitors,
          1,200+ participants), organized 5+ workshops and hackathons engaging
          1,000+ students.
        </div>
      </div>
    </section>
  );
}
