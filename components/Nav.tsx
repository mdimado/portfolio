"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

const links = [
  { href: "#experience", label: "experience" },
  { href: "#projects", label: "projects" },
  { href: "#skills", label: "skills" },
  { href: "#contact", label: "contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 200,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "1.1rem 3rem",
        background: scrolled ? "rgba(9,9,10,0.9)" : "transparent",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
        transition: "background 0.3s, border-color 0.3s, backdrop-filter 0.3s",
      }}
    >
      <a
        href="#"
        style={{
          fontFamily: "var(--font-mono), monospace",
          fontSize: "0.9rem",
          color: "var(--text)",
          textDecoration: "none",
          letterSpacing: "-0.01em",
        }}
      >
        ~/<span style={{ color: "var(--orange)" }}>imad</span>{" "}
        <span style={{ color: "var(--text-muted)" }}>›</span>
      </a>

      <ul style={{ display: "flex", gap: "2.5rem", listStyle: "none", margin: 0, padding: 0 }}>
        {links.map((l) => (
          <li key={l.href}>
            <a
              href={l.href}
              style={{
                fontFamily: "var(--font-mono), monospace",
                fontSize: "0.78rem",
                color: "var(--text-dim)",
                textDecoration: "none",
                letterSpacing: "0.04em",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "var(--orange)")}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "var(--text-dim)")}
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>

      <a
        href="mailto:mdimad005@gmail.com"
        style={{
          fontFamily: "var(--font-mono), monospace",
          fontSize: "0.76rem",
          color: "var(--orange)",
          border: "1px solid var(--orange-border)",
          padding: "0.38rem 1rem",
          borderRadius: "2px",
          textDecoration: "none",
          letterSpacing: "0.04em",
          background: "var(--orange-subtle)",
          transition: "background 0.2s",
        }}
      >
        hire me
      </a>
    </nav>
  );
}
