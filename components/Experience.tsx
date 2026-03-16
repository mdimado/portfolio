const experiences = [
  {
    date: "Sep 2025 – Present",
    role: "Security Engineer Intern",
    company: "The Linux Foundation · O-RAN SC",
    location: "U.S. — Remote",
    bullets: [
      "Threat & Vulnerability Assessment: CVE scanning across 50+ O-RAN-SC repositories, identifying 350+ vulnerabilities and remediating critical issues.",
      "Security Automation Tools: Built automated scanning workflows using Snyk and Grype; produced consolidated vulnerability dashboards for maintainers.",
      "Security Architecture Guidance: Resolved CVEs in core RIC services and contributed secure design improvements for rate limiting, authorization, and service hardening.",
    ],
    tags: ["Go", "Snyk", "Grype", "CVE", "O-RAN SC", "Kubernetes", "PKI"],
  },
  {
    date: "May 2025 – Sep 2025",
    role: "Software Engineer Intern — Security",
    company: "Google Summer of Code 2025 · OpenPrinting (Linux Foundation)",
    location: "U.S. — Remote",
    bullets: [
      "Adversarial Security Testing: Fuzz testing on Go and Python printing infrastructure by integrating goipp, ipp-usb, pyppd, and pycups with OSS-Fuzz.",
      "Security Automation: Developed 20+ Go and Python fuzz harnesses and seed corpora to continuously test protocol parsers, file processors, and CUPS bindings.",
      "Architecture & Attack-Surface Analysis: Analyzed IPP, PPD, and USB printing data paths to identify high-risk parsing and protocol surfaces for targeted fuzz coverage.",
    ],
    tags: ["Go", "Python", "OSS-Fuzz", "Fuzz Testing", "IPP", "CUPS", "Linux"],
  },
  {
    date: "Sep 2024 – Dec 2024",
    role: "Backend Development Intern",
    company: "COMETLABS",
    location: "Hyderabad, India",
    bullets: [
      "Cloud Architecture & Secure Deployment: Refactored a monolithic Node.js backend into microservices with containerized AWS deployments and CI/CD pipelines.",
      "Secure Execution Systems: Engineered a distributed code execution platform with sandboxed workloads and framework-isolated runtime environments.",
      "Scalable Infrastructure: Evaluated Kubernetes orchestration strategies to improve backend scalability, reliability, and operational security.",
    ],
    tags: ["Node.js", "AWS", "Docker", "Kubernetes", "CI/CD", "Microservices"],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      style={{
        maxWidth: 1100,
        margin: "0 auto",
        padding: "7rem 3rem",
      }}
    >
      <div className="reveal">
        <p className="section-label">// 01 · experience</p>
        <h2
          style={{
            fontSize: "clamp(2rem, 4vw, 3rem)",
            fontWeight: 800,
            letterSpacing: "-0.02em",
            marginBottom: "3.5rem",
            lineHeight: 1.1,
          }}
        >
          Where I&apos;ve worked.
        </h2>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        {experiences.map((exp, i) => (
          <div
            key={i}
            className="reveal"
            style={{
              display: "grid",
              gridTemplateColumns: "200px 1fr",
              gap: "2.5rem",
              padding: "2.2rem 0",
              borderTop: "1px solid var(--border)",
              ...(i === experiences.length - 1
                ? { borderBottom: "1px solid var(--border)" }
                : {}),
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: "0.74rem",
                  color: "var(--text-muted)",
                  lineHeight: 1.6,
                }}
              >
                {exp.date}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: "0.72rem",
                  color: "var(--text-muted)",
                  marginTop: "0.3rem",
                }}
              >
                {exp.location}
              </div>
            </div>

            <div>
              <div
                style={{
                  fontSize: "1.1rem",
                  fontWeight: 700,
                  marginBottom: "0.25rem",
                  letterSpacing: "-0.01em",
                }}
              >
                {exp.role}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: "0.78rem",
                  color: "var(--orange)",
                  marginBottom: "0.9rem",
                }}
              >
                {exp.company}
              </div>
              <ul
                style={{
                  paddingLeft: 0,
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.55rem",
                }}
              >
                {exp.bullets.map((b, j) => (
                  <li
                    key={j}
                    style={{
                      fontSize: "0.87rem",
                      color: "var(--text-dim)",
                      lineHeight: 1.7,
                      display: "flex",
                      gap: "0.7rem",
                    }}
                  >
                    <span style={{ color: "var(--orange)", flexShrink: 0 }}>◦</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.4rem",
                  marginTop: "1rem",
                }}
              >
                {exp.tags.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
