"use client";
import { useState } from "react";

const projects = [
  {
    num: "01",
    name: "Virtual IPP-over-USB Emulator",
    desc: "Virtual printer emulator that simulates USB print devices for protocol testing and fuzzing of CUPS and ipp-usb — no physical hardware required. Built for GSoC 2025.",
    tags: ["Go", "IPP", "USB", "OSS-Fuzz", "CUPS"],
    link: "https://github.com/mdimad005",
    category: "security",
  },
  {
    num: "02",
    name: "Verisite",
    desc: "Browser extension that detects malicious websites using a fine-tuned DeBERTa v3 model and URL-based feature analysis to produce a probabilistic safety score.",
    tags: ["Python", "DeBERTa v3", "NLP", "Browser Extension", "ML"],
    link: "https://github.com/mdimad005",
    category: "security",
  },
  {
    num: "03",
    name: "O-RAN CVE Remediation Suite",
    desc: "Automated security scanning workflows using Snyk and Grype across 50+ repositories. Built consolidated vulnerability dashboards surfacing 350+ issues for maintainers.",
    tags: ["Snyk", "Grype", "Go", "GitHub Actions", "O-RAN"],
    link: "https://github.com/mdimad005",
    category: "security",
  },
  {
    num: "04",
    name: "ScholarSearch",
    desc: "AI-powered research discovery platform aggregating publications across 10+ sources with automated summarization and visualization via web app, API, and spreadsheet integrations.",
    tags: ["Python", "APIs", "NLP", "React", "FastAPI"],
    link: "https://github.com/mdimad005",
    category: "software",
  },
  {
    num: "05",
    name: "Sandboxed Code Execution Platform",
    desc: "Distributed code execution platform (built @ COMETLABS) with sandboxed workloads and framework-isolated runtime environments deployed on AWS.",
    tags: ["Node.js", "Docker", "AWS", "Kubernetes", "Security"],
    link: "https://github.com/mdimad005",
    category: "software",
  },
  {
    num: "06",
    name: "MindScape",
    desc: "Full-stack mental wellness platform with mood tracking, sentiment analysis, and AI-assisted self-care recommendations with community features.",
    tags: ["React", "Python", "NLP", "PostgreSQL", "Fullstack"],
    link: "https://github.com/mdimad005",
    category: "software",
  },
];

export default function Projects() {
  const [filter, setFilter] = useState<"all" | "security" | "software">("all");

  const filtered = projects.filter(
    (p) => filter === "all" || p.category === filter
  );

  return (
    <section
      id="projects"
      style={{
        maxWidth: 1100,
        margin: "0 auto",
        padding: "0 3rem 7rem",
      }}
    >
      <div className="reveal">
        <p className="section-label">// 02 · projects</p>
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            marginBottom: "2.5rem",
          }}
        >
          <h2
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
            }}
          >
            Things I&apos;ve built.
          </h2>
          <div
            style={{
              display: "flex",
              gap: "0.5rem",
              fontFamily: "var(--font-mono), monospace",
              fontSize: "0.75rem",
            }}
          >
            {(["all", "security", "software"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{
                  padding: "0.3rem 0.9rem",
                  border: `1px solid ${filter === f ? "var(--orange)" : "var(--border)"}`,
                  background: filter === f ? "var(--orange-subtle)" : "transparent",
                  color: filter === f ? "var(--orange)" : "var(--text-muted)",
                  cursor: "none",
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: "0.72rem",
                  letterSpacing: "0.05em",
                  transition: "all 0.2s",
                  borderRadius: "2px",
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div
        className="reveal"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "1px",
          background: "var(--border)",
          border: "1px solid var(--border)",
        }}
      >
        {filtered.map((p) => (
          <ProjectCard key={p.num} project={p} />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "block",
        background: hovered ? "var(--surface)" : "var(--bg)",
        padding: "2rem",
        textDecoration: "none",
        color: "inherit",
        position: "relative",
        overflow: "hidden",
        transition: "background 0.2s",
      }}
    >
      {hovered && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "var(--orange-subtle)",
            pointerEvents: "none",
          }}
        />
      )}
      <div
        style={{
          fontFamily: "var(--font-mono), monospace",
          fontSize: "0.68rem",
          color: "var(--text-muted)",
          marginBottom: "0.8rem",
        }}
      >
        {project.num} ——{" "}
        <span
          style={{
            color:
              project.category === "security" ? "var(--orange)" : "#8fb89a",
            marginLeft: "0.3rem",
          }}
        >
          {project.category}
        </span>
      </div>
      <div
        style={{
          fontSize: "1rem",
          fontWeight: 700,
          marginBottom: "0.5rem",
          letterSpacing: "-0.01em",
          lineHeight: 1.3,
        }}
      >
        {project.name}
      </div>
      <div
        style={{
          fontSize: "0.84rem",
          color: "var(--text-dim)",
          lineHeight: 1.65,
          marginBottom: "1.1rem",
        }}
      >
        {project.desc}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem", marginBottom: "0.8rem" }}>
        {project.tags.map((t) => (
          <span key={t} className="tag">
            {t}
          </span>
        ))}
      </div>
      <div
        style={{
          fontFamily: "var(--font-mono), monospace",
          fontSize: "0.76rem",
          color: "var(--orange)",
          opacity: hovered ? 1 : 0,
          transform: hovered ? "translateX(4px)" : "translateX(0)",
          transition: "opacity 0.2s, transform 0.2s",
        }}
      >
        → view on GitHub
      </div>
    </a>
  );
}
