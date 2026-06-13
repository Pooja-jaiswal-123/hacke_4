import { useState, useRef } from "react";

const SUGGESTIONS = [
  "How many active users are there?",
  "Show top 5 cities by user count",
  "What is the acceptance rate of interests?",
  "Revenue breakdown by payment method",
  "Which profession has the most users?",
];

export default function ChatInput({ onSend, disabled }) {
  const [text, setText] = useState("");
  const textareaRef = useRef(null);

  const submit = () => {
    const q = text.trim();
    if (!q || disabled) return;
    onSend(q);
    setText("");
    textareaRef.current?.focus();
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };

  return (
    <div style={{ padding: "12px 16px 16px", borderTop: "1px solid var(--border)" }}>
      {/* Suggestion chips */}
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            onClick={() => { setText(s); textareaRef.current?.focus(); }}
            disabled={disabled}
            style={{
              background: "var(--surface2)",
              border: "1px solid var(--border)",
              borderRadius: 99,
              padding: "4px 12px",
              fontSize: 12,
              color: "var(--text-muted)",
              transition: "all 0.15s",
            }}
            onMouseEnter={e => {
              e.target.style.borderColor = "var(--accent)";
              e.target.style.color = "var(--accent-light)";
            }}
            onMouseLeave={e => {
              e.target.style.borderColor = "var(--border)";
              e.target.style.color = "var(--text-muted)";
            }}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Input row */}
      <div style={{
        display: "flex", gap: 10,
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius)",
        padding: "10px 12px",
        alignItems: "flex-end",
      }}>
        <textarea
          ref={textareaRef}
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Ask anything about the database… (Hinglish works too!)"
          disabled={disabled}
          rows={1}
          style={{
            flex: 1,
            background: "transparent",
            border: "none",
            outline: "none",
            color: "var(--text)",
            fontSize: 14,
            resize: "none",
            maxHeight: 120,
            lineHeight: 1.5,
          }}
        />
        <button
          onClick={submit}
          disabled={disabled || !text.trim()}
          style={{
            background: disabled || !text.trim() ? "var(--border)" : "var(--accent)",
            color: "#fff",
            borderRadius: "var(--radius-sm)",
            padding: "8px 18px",
            fontSize: 14,
            fontWeight: 600,
            transition: "background 0.15s",
            flexShrink: 0,
          }}
        >
          {disabled ? "…" : "Ask"}
        </button>
      </div>
      <div style={{ marginTop: 6, color: "var(--text-dim)", fontSize: 11, textAlign: "center" }}>
        Read-only access · SQL shown for transparency · Sensitive fields hidden
      </div>
    </div>
  );
}
