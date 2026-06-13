export default function ResultTable({ columns, rows }) {
  if (!columns || !rows) return null;

  return (
    <div style={{ overflowX: "auto", marginTop: 10 }}>
      <table style={{
        width: "100%",
        borderCollapse: "collapse",
        fontSize: 13,
      }}>
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col} style={{
                textAlign: "left",
                padding: "8px 12px",
                background: "var(--surface2)",
                color: "var(--accent-light)",
                fontWeight: 600,
                borderBottom: "2px solid var(--accent)",
                whiteSpace: "nowrap",
              }}>
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr key={ri} style={{
              background: ri % 2 === 0 ? "transparent" : "var(--surface2)",
              transition: "background 0.15s",
            }}
              onMouseEnter={e => e.currentTarget.style.background = "var(--accent-dim)"}
              onMouseLeave={e => e.currentTarget.style.background = ri % 2 === 0 ? "transparent" : "var(--surface2)"}
            >
              {row.map((cell, ci) => (
                <td key={ci} style={{
                  padding: "8px 12px",
                  borderBottom: "1px solid var(--border)",
                  color: "var(--text)",
                  maxWidth: 300,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}>
                  {cell === null ? <span style={{ color: "var(--text-dim)" }}>NULL</span> : String(cell)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{ marginTop: 6, color: "var(--text-muted)", fontSize: 12 }}>
        {rows.length} row{rows.length !== 1 ? "s" : ""}
        {rows.length === 500 ? " (limit reached — refine your query)" : ""}
      </div>
    </div>
  );
}
