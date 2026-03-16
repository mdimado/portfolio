export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--border)",
        padding: "1.4rem 3rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <span
        style={{
          fontFamily: "var(--font-mono), monospace",
          fontSize: "0.74rem",
          color: "var(--text-muted)",
        }}
      >
        © 2026{" "}
        <span style={{ color: "var(--orange)" }}>Mohammed Imaduddin</span>
      </span>
      <span
        style={{
          fontFamily: "var(--font-mono), monospace",
          fontSize: "0.74rem",
          color: "var(--text-muted)",
        }}
      >
        Hyderabad, India
      </span>
      <span
        style={{
          fontFamily: "var(--font-mono), monospace",
          fontSize: "0.74rem",
          color: "var(--text-muted)",
        }}
      >
        built with{" "}
        <span style={{ color: "var(--orange)" }}>Love</span> + precision
      </span>
    </footer>
  );
}
