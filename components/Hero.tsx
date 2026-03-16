"use client"

export default function Hero() {
  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "8rem 3rem 5rem",
        position: "relative",
        overflow: "hidden",
        maxWidth: "1200px",
        margin: "0 auto",
      }}
    >
      {/* Grid bg */}
      <div className="grid-bg" />

      {/* Glow blob */}
      <div
        className="glow-blob"
        style={{ top: "5%", left: "-15%", zIndex: 0 }}
      />

      <div style={{ position: "relative", zIndex: 1 }}>
        {/* Eyebrow */}
        <p
          className="fade-up-1"
          style={{
            fontFamily: "var(--font-mono), monospace",
            fontSize: "0.82rem",
            color: "var(--orange)",
            marginBottom: "1.6rem",
            display: "flex",
            alignItems: "center",
            gap: "6px",
          }}
        >
          ~$ init portfolio — Mar 2026
          <span
            className="blink"
            style={{
              display: "inline-block",
              width: 9,
              height: "1.1em",
              background: "var(--orange)",
              verticalAlign: "middle",
            }}
          />
        </p>

        {/* Main title */}
        <h1
          className="fade-up-2"
          style={{
            fontSize: "clamp(3.2rem, 7vw, 7rem)",
            fontWeight: 800,
            lineHeight: 1.04,
            letterSpacing: "-0.025em",
            maxWidth: 860,
            fontFamily: "var(--font-sans), sans-serif",
          }}
        >
          Security{" "}
          <span style={{ color: "var(--orange)" }}>engineering</span>
          <br />
          that ships.
        </h1>

        {/* Sub */}
        <p
          className="fade-up-3"
          style={{
            fontFamily: "var(--font-mono), monospace",
            fontSize: "0.88rem",
            color: "var(--text-dim)",
            maxWidth: 600,
            lineHeight: 1.9,
            marginTop: "1.6rem",
          }}
        >
          Mohammed Imaduddin — Security Engineer &amp; Software Developer.
          <br />
          O-RAN SC · GSoC 2025 (Linux Foundation) · CBIT, Hyderabad.
          <br />
          <span style={{ color: "var(--text-muted)" }}>
            350+ CVEs remediated · 20+ fuzz harnesses · open source
          </span>
        </p>

        {/* CTA */}
        <div
          className="fade-up-4"
          style={{ display: "flex", gap: "1rem", marginTop: "2.5rem" }}
        >
          <a
            href="#projects"
            style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: "0.8rem",
              padding: "0.72rem 1.7rem",
              background: "var(--orange)",
              color: "#000",
              textDecoration: "none",
              letterSpacing: "0.03em",
              fontWeight: 600,
              transition: "background 0.2s, transform 0.15s",
              display: "inline-block",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "#ff8c45";
              (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "var(--orange)";
              (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
            }}
          >
            view work
          </a>
          <a
            href="/Imad_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: "0.8rem",
              padding: "0.72rem 1.7rem",
              border: "1px solid var(--border)",
              color: "var(--text-dim)",
              textDecoration: "none",
              letterSpacing: "0.03em",
              transition: "border-color 0.2s, color 0.2s, transform 0.15s",
              display: "inline-block",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "var(--orange)";
              (e.currentTarget as HTMLElement).style.color = "var(--orange)";
              (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
              (e.currentTarget as HTMLElement).style.color = "var(--text-dim)";
              (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
            }}
          >
            résumé ↗
          </a>
        </div>

        {/* Terminal card */}
        <div
          className="fade-up-5"
          style={{
            marginTop: "3.5rem",
            border: "1px solid var(--border)",
            background: "var(--surface)",
            maxWidth: 800,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0.65rem 1.2rem",
              background: "var(--surface2)",
              borderBottom: "1px solid var(--border)",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-mono), monospace",
                fontSize: "0.75rem",
                color: "var(--text-dim)",
                display: "flex",
                gap: "0.5rem",
                alignItems: "center",
              }}
            >
              <span style={{ color: "var(--orange)" }}>›</span>
              imad@security-lab ~ recent highlights
            </span>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <span className="tag tag-orange">GSoC ✓</span>
              <span className="tag tag-orange">O-RAN ✓</span>
            </div>
          </div>
          <div
            style={{
              padding: "1.1rem 1.5rem",
              fontFamily: "var(--font-mono), monospace",
              fontSize: "0.8rem",
              lineHeight: 1.9,
              color: "var(--text-dim)",
            }}
          >
            <TermLine cmd="git log --oneline --recent" />
            <br />
            <TermCommit hash="f3a2b91" msg="feat(oran): CVE scan 50+ repos → 350+ vulns remediated" />
            <TermCommit hash="c812dd0" msg="feat(gsoc): 20+ fuzz harnesses for OpenPrinting / OSS-Fuzz" />
            <TermCommit hash="b44e19a" msg="feat(gsoc): IPP-over-USB virtual emulator for protocol testing" />
            <TermCommit hash="a90f113" msg="feat(cometlabs): monolith → microservices + sandboxed execution" />
            <TermCommit hash="3c7f008" msg='feat(verisite): DeBERTa v3 phishing detector browser ext' comment />
            <br />
            <TermLine cmd='"building security-first systems that ship."' isString />
          </div>
        </div>
      </div>
    </section>
  );
}

function TermLine({ cmd, isString }: { cmd: string; isString?: boolean }) {
  return (
    <div>
      <span style={{ color: "var(--orange)" }}>$ </span>
      <span style={{ color: isString ? "#c8a96e" : "var(--text-dim)" }}>{cmd}</span>
    </div>
  );
}

function TermCommit({ hash, msg, comment }: { hash: string; msg: string; comment?: boolean }) {
  return (
    <div>
      <span style={{ color: "#8fb89a" }}>{hash} </span>
      <span style={{ color: comment ? "#3a3a38" : "#c8a96e" }}>{msg}</span>
    </div>
  );
}
