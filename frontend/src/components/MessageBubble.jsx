import SqlBlock from "./SqlBlock";
import ResultTable from "./ResultTable";
import ResultChart from "./ResultChart";

const TYPE_BADGE = {
  table: { label: "Table", color: "#06b6d4" },
  chart: { label: "Chart", color: "#7c5cfc" },
  scalar: { label: "Result", color: "#22c55e" },
  clarification: { label: "Needs more info", color: "#f59e0b" },
  error: { label: "Error", color: "#ef4444" },
};

export default function MessageBubble({ msg }) {
  if (msg.role === "user") {
    return (
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 16 }}>
        <div style={{
          background: "var(--accent)",
          color: "#fff",
          padding: "10px 16px",
          borderRadius: "18px 18px 4px 18px",
          maxWidth: "75%",
          lineHeight: 1.5,
          fontWeight: 500,
        }}>
          {msg.content}
        </div>
      </div>
    );
  }

  // Assistant message
  const { type, answer, sql, columns, rows, chart_type, error } = msg.data || {};
  const badge = TYPE_BADGE[type] || TYPE_BADGE.table;

  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
        <div style={{
          width: 28, height: 28, borderRadius: "50%",
          background: "var(--accent-dim)",
          border: "1px solid var(--accent)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 14,
        }}>✦</div>
        <span style={{ fontSize: 12, color: "var(--text-muted)", fontWeight: 600 }}>QueryGPT</span>
        {type && (
          <span style={{
            fontSize: 11, padding: "2px 8px",
            background: badge.color + "22",
            color: badge.color,
            border: `1px solid ${badge.color}55`,
            borderRadius: 99, fontWeight: 600,
          }}>{badge.label}</span>
        )}
      </div>

      <div style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "4px 18px 18px 18px",
        padding: "14px 16px",
        maxWidth: "92%",
      }}>
        {/* Answer summary */}
        {answer && (
          <p style={{ color: "var(--text)", marginBottom: (columns || error) ? 10 : 0 }}>
            {answer}
          </p>
        )}

        {/* Error */}
        {error && (
          <div style={{
            background: "#ef444422", border: "1px solid #ef444455",
            borderRadius: "var(--radius-sm)", padding: "8px 12px",
            color: "#ef4444", fontSize: 13, marginTop: 6,
          }}>
            ⚠ {error}
          </div>
        )}

        {/* Scalar */}
        {type === "scalar" && rows?.[0]?.[0] !== undefined && (
          <div style={{
            fontSize: 36, fontWeight: 700,
            color: "var(--accent-light)",
            lineHeight: 1, marginTop: 4,
          }}>
            {String(rows[0][0])}
            {columns?.[0] && (
              <span style={{ fontSize: 14, color: "var(--text-muted)", marginLeft: 8, fontWeight: 400 }}>
                {columns[0]}
              </span>
            )}
          </div>
        )}

        {/* Chart */}
        {type === "chart" && <ResultChart columns={columns} rows={rows} chartType={chart_type} />}

        {/* Table */}
        {type === "table" && <ResultTable columns={columns} rows={rows} />}

        {/* SQL block */}
        {sql && <SqlBlock sql={sql} />}
      </div>
    </div>
  );
}
