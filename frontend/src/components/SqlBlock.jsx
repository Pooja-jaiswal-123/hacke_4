import { useState } from "react";

export default function SqlBlock({ sql }) {
  const [open, setOpen] = useState(false);
  if (!sql) return null;
  return (
    <div style={{ marginTop: 10 }}>
      <button
        onClick={() => setOpen((o) => !o)}
        style={{
          background: "var(--accent-dim)",
          color: "var(--accent-light)",
          border: "1px solid var(--accent)",
          borderRadius: "var(--radius-sm)",
          padding: "3px 10px",
          fontSize: 12,
          fontFamily: "var(--font)",
          display: "flex", alignItems: "center", gap: 5,
        }}
      >
        <span>{open ? "▾" : "▸"}</span> {open ? "Hide SQL" : "View SQL"}
      </button>
      {open && (
        <pre style={{
          marginTop: 8,
          background: "#0a0c10",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius-sm)",
          padding: "12px 14px",
          fontFamily: "var(--mono)",
          fontSize: 12,
          color: "#a8d8a8",
          overflowX: "auto",
          whiteSpace: "pre-wrap",
          wordBreak: "break-word",
          lineHeight: 1.7,
        }}>
          {sql}
        </pre>
      )}
    </div>
  );
}
