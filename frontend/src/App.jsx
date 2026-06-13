import { useRef, useEffect } from "react";
import { useChatStore } from "./store/chatStore";
import { sendQuery } from "./api/query";
import ChatInput from "./components/ChatInput";
import MessageBubble from "./components/MessageBubble";
import Loader from "./components/Loader";

export default function App() {
  const { messages, loading, addMessage, setLoading, clearChat } = useChatStore();
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSend = async (question) => {
    addMessage({ role: "user", content: question });
    setLoading(true);

    // Build history for context
    const history = messages.slice(-8).map((m) => ({
      role: m.role,
      content: m.role === "user" ? m.content : (m.data?.answer || ""),
    }));

    try {
      const data = await sendQuery(question, history);
      addMessage({ role: "assistant", data });
    } catch (err) {
      addMessage({
        role: "assistant",
        data: {
          type: "error",
          error: err?.response?.data?.detail || "Failed to reach the server. Is the backend running?",
        },
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      display: "flex", flexDirection: "column",
      height: "100vh", maxWidth: 900, margin: "0 auto",
    }}>
      {/* Header */}
      <header style={{
        padding: "16px 20px",
        borderBottom: "1px solid var(--border)",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: "var(--surface)",
        flexShrink: 0,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: "linear-gradient(135deg, var(--accent), #c084fc)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 18,
          }}>✦</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 16 }}>QueryGPT</div>
            <div style={{ fontSize: 11, color: "var(--text-muted)" }}>NikahForever · 12 tables · ~40K records</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{
            background: "#22c55e22", color: "#22c55e",
            border: "1px solid #22c55e44",
            borderRadius: 99, fontSize: 11, padding: "3px 10px", fontWeight: 600,
          }}>● Live</span>
          {messages.length > 0 && (
            <button
              onClick={clearChat}
              style={{
                background: "var(--surface2)", border: "1px solid var(--border)",
                color: "var(--text-muted)", borderRadius: "var(--radius-sm)",
                padding: "5px 12px", fontSize: 12,
              }}
            >Clear</button>
          )}
        </div>
      </header>

      {/* Chat area */}
      <div style={{
        flex: 1, overflowY: "auto",
        padding: "20px 20px 0",
      }}>
        {messages.length === 0 && (
          <div style={{
            display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center",
            height: "60%", gap: 16,
          }}>
            <div style={{
              width: 64, height: 64, borderRadius: 18,
              background: "linear-gradient(135deg, var(--accent), #c084fc)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 32,
            }}>✦</div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 6 }}>Ask your database anything</div>
              <div style={{ color: "var(--text-muted)", fontSize: 14, maxWidth: 420 }}>
                Plain English or Hinglish — QueryGPT converts your question to SQL and shows you the results instantly.
              </div>
            </div>
            <div style={{
              display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center", maxWidth: 520,
            }}>
              {["Users by city", "Revenue this month", "Match acceptance rate", "Top professions"].map(hint => (
                <span key={hint} style={{
                  background: "var(--surface)", border: "1px solid var(--border)",
                  borderRadius: 99, padding: "5px 14px", fontSize: 12, color: "var(--text-muted)",
                }}>{hint}</span>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg, i) => (
          <MessageBubble key={i} msg={msg} />
        ))}

        {loading && (
          <div style={{ marginBottom: 16 }}>
            <Loader />
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <ChatInput onSend={handleSend} disabled={loading} />
    </div>
  );
}
