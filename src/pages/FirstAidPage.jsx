// src/pages/FirstAidPage.jsx
import { useState } from "react";
import firstaid from "../data/firstaid.json";

export default function FirstAidPage() {
  const [search,   setSearch]   = useState("");
  const [expanded, setExpanded] = useState(null);
  const [showVirtual, setShowVirtual] = useState(false);

  const filtered = firstaid.filter((f) =>
    f.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ 
      minHeight: "100vh", 
      paddingTop: 80, 
      padding: "80px 20px 40px", 
      maxWidth: 1000, 
      margin: "0 auto",
      background: "linear-gradient(135deg, rgba(99,102,241,0.05) 0%, rgba(168,85,247,0.05) 100%)"
    }}>

      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <div style={{ marginBottom: 16, display: "inline-block" }}>
          <span style={{ fontSize: 48, animation: "pulse 2s infinite" }}>🆘</span>
        </div>
        <h1 style={{ 
          fontFamily: "'Playfair Display', serif", 
          background: "linear-gradient(135deg, #fff 0%, #a1a8ff 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          fontSize: "clamp(28px,5vw,42px)", 
          marginBottom: 12,
          fontWeight: 800,
          letterSpacing: "-0.02em"
        }}>
          First Aid Guide
        </h1>
        <p style={{ color: "rgba(255,255,255,0.5)", fontFamily: "'DM Sans', sans-serif", fontSize: 16, marginBottom: 28, maxWidth: 600, margin: "0 auto 28px" }}>
          Your trusted resource for step-by-step emergency response. Clear guidance when every second counts.
        </p>
        
        <div style={{ display: "flex", gap: 12, justifyContent: "center", marginBottom: 28, flexWrap: "wrap", fontSize: 12 }}>
          <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: 20, padding: "6px 14px", color: "#fca5a5" }}>
            {filtered.length} Conditions
          </div>
          <div style={{ background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.3)", borderRadius: 20, padding: "6px 14px", color: "#86efac" }}>
            ✓ Quick Response
          </div>
          <div style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.3)", borderRadius: 20, padding: "6px 14px", color: "#93c5fd" }}>
            Always Available
          </div>
        </div>

        <div style={{ position: "relative", maxWidth: 500, margin: "0 auto" }}>
          <span style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", fontSize: 18 }}>🔍</span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by condition (headache, burns, poisoning...)"
            style={{ 
              width: "100%", 
              background: "rgba(255,255,255,0.08)", 
              border: "1px solid rgba(255,255,255,0.15)", 
              borderRadius: 14, 
              padding: "14px 18px 14px 42px", 
              color: "#fff", 
              fontFamily: "'DM Sans', sans-serif", 
              fontSize: 14,
              outline: "none",
              transition: "all 0.3s",
              boxShadow: "0 0 0 0 rgba(99,102,241,0)"
            }}
            onFocus={(e) => {
              e.target.style.background = "rgba(255,255,255,0.12)";
              e.target.style.borderColor = "rgba(99,102,241,0.4)";
              e.target.style.boxShadow = "0 0 20px rgba(99,102,241,0.2)";
            }}
            onBlur={(e) => {
              e.target.style.background = "rgba(255,255,255,0.08)";
              e.target.style.borderColor = "rgba(255,255,255,0.15)";
              e.target.style.boxShadow = "0 0 0 0 rgba(99,102,241,0)";
            }}
          />
        </div>

        <div style={{ background: "rgba(56,189,248,0.08)", border: "1px solid rgba(56,189,248,0.22)", borderRadius: 20, padding: 22, marginTop: 22, textAlign: "left" }}>
          <div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
            <span style={{ fontSize: 30 }}>🎥</span>
            <div>
              <div style={{ color: "#fff", fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 18 }}>Need a live demonstration?</div>
              <div style={{ color: "rgba(255,255,255,0.68)", fontSize: 14, maxWidth: 640, marginTop: 4 }}>
                Get step-by-step guidance from trained medical personnel with a virtual first aid session.
              </div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 18 }}>
            <a
              href="mailto:medical.support@example.com?subject=Virtual%20First%20Aid%20Demonstration"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#38bdf8",
                color: "#0f172a",
                borderRadius: 14,
                padding: "12px 18px",
                textDecoration: "none",
                fontWeight: 700,
                fontFamily: "'DM Sans', sans-serif",
                boxShadow: "0 10px 30px rgba(56,189,248,0.18)"
              }}
            >
              Request virtual meeting
            </a>
            <button
              type="button"
              onClick={() => setShowVirtual(!showVirtual)}
              style={{
                background: "rgba(255,255,255,0.08)",
                color: "#fff",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: 14,
                padding: "12px 18px",
                cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 700
              }}
            >
              {showVirtual ? "Hide details" : "How it works"}
            </button>
          </div>
          {showVirtual && (
            <div style={{ marginTop: 16, padding: 16, borderRadius: 14, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.78)", fontSize: 14, lineHeight: 1.7 }}>
              A virtual medical session can demonstrate first aid actions live while you follow along. Use the button above to email a medical support team and request a secure video call or remote consultation.
            </div>
          )}
        </div>
      </div>

      {/* Accordion cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 20px" }}>
            <span style={{ fontSize: 48, marginBottom: 16, display: "block" }}>🔎</span>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 16 }}>No conditions match your search. Try another term.</p>
          </div>
        ) : (
          filtered.map((f, idx) => {
            const isOpen = expanded === f.id;
            return (
              <div
                key={f.id}
                style={{ 
                  background: isOpen 
                    ? `linear-gradient(135deg, ${f.color}15 0%, rgba(255,255,255,0.02) 100%)`
                    : "rgba(255,255,255,0.04)", 
                  border: `1.5px solid ${isOpen ? f.color + "50" : "rgba(255,255,255,0.1)"}`, 
                  borderRadius: 16, 
                  overflow: "hidden", 
                  transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
                  boxShadow: isOpen ? `0 20px 50px ${f.color}15` : "0 4px 20px rgba(0,0,0,0.2)",
                  transform: isOpen ? "translateY(-2px)" : "translateY(0)"
                }}
              >
                {/* Accordion header */}
                <button
                  onClick={() => setExpanded(isOpen ? null : f.id)}
                  style={{ 
                    width: "100%", 
                    background: "none", 
                    border: "none", 
                    padding: "20px 24px", 
                    display: "flex", 
                    alignItems: "center", 
                    justifyContent: "space-between", 
                    cursor: "pointer",
                    transition: "all 0.2s"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "rgba(255,255,255,0.02)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "none";
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 16, flex: 1 }}>
                    <span style={{ fontSize: 32, transition: "transform 0.3s", transform: isOpen ? "scale(1.1)" : "scale(1)" }}>{f.icon}</span>
                    <div style={{ textAlign: "left" }}>
                      <span style={{ color: "#fff", fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 18, display: "block", marginBottom: 4 }}>
                        {f.category}
                      </span>
                      <span style={{ color: "rgba(255,255,255,0.4)", fontFamily: "'DM Sans', sans-serif", fontSize: 12 }}>
                        Tap to view guidance
                      </span>
                    </div>
                  </div>
                  <div style={{ 
                    display: "flex", 
                    alignItems: "center", 
                    justifyContent: "center",
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    background: `${f.color}20`,
                    transition: "all 0.3s"
                  }}>
                    <span style={{ color: f.color, fontSize: 16, transition: "transform 0.3s", transform: isOpen ? "rotate(180deg)" : "rotate(0)" }}>▼</span>
                  </div>
                </button>

                {/* Accordion body */}
                {isOpen && (
                  <div style={{ 
                    padding: "24px", 
                    display: "flex", 
                    flexDirection: "column", 
                    gap: 20,
                    animation: "slideDown 0.3s ease-out"
                  }}>

                    {/* Image Section */}
                    {f.image && (
                      <div style={{
                        width: "100%",
                        height: 220,
                        borderRadius: 12,
                        overflow: "hidden",
                        background: `linear-gradient(135deg, ${f.color}20 0%, ${f.color}05 100%)`,
                        border: `1.5px solid ${f.color}30`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                      }}>
                        <img 
                          src={f.image}
                          alt={f.category}
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            borderRadius: 12
                          }}
                          onError={(e) => {
                            e.target.style.display = "none";
                          }}
                        />
                      </div>
                    )}

                    {/* Signs */}
                    <div>
                      <div style={{ color: f.color, fontSize: 12, fontFamily: "'DM Sans', sans-serif", fontWeight: 700, marginBottom: 12, letterSpacing: "0.05em", textTransform: "uppercase" }}>
                        ⚠️ Emergency Signs
                      </div>
                      <ul style={{ margin: 0, paddingLeft: 20 }}>
                        {f.signs.map((s, i) => (
                          <li key={i} style={{ 
                            color: "rgba(255,255,255,0.7)", 
                            fontSize: 14, 
                            fontFamily: "'DM Sans', sans-serif", 
                            lineHeight: 1.8, 
                            marginBottom: 8,
                            listStyleType: "disc"
                          }}>
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Do's and Don'ts */}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                      <div style={{ background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.25)", borderRadius: 12, padding: 18 }}>
                        <div style={{ color: "#22c55e", fontSize: 12, fontFamily: "'DM Sans', sans-serif", fontWeight: 700, marginBottom: 12, letterSpacing: "0.05em", textTransform: "uppercase" }}>✅ What To Do</div>
                        <ul style={{ margin: 0, paddingLeft: 18 }}>
                          {f.dos.map((d, i) => (
                            <li key={i} style={{ 
                              color: "rgba(255,255,255,0.7)", 
                              fontSize: 13, 
                              fontFamily: "'DM Sans', sans-serif", 
                              lineHeight: 1.7, 
                              marginBottom: 6
                            }}>{d}</li>
                          ))}
                        </ul>
                      </div>
                      <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.25)", borderRadius: 12, padding: 18 }}>
                        <div style={{ color: "#ef4444", fontSize: 12, fontFamily: "'DM Sans', sans-serif", fontWeight: 700, marginBottom: 12, letterSpacing: "0.05em", textTransform: "uppercase" }}>❌ What NOT To Do</div>
                        <ul style={{ margin: 0, paddingLeft: 18 }}>
                          {f.donts.map((d, i) => (
                            <li key={i} style={{ 
                              color: "rgba(255,255,255,0.7)", 
                              fontSize: 13, 
                              fontFamily: "'DM Sans', sans-serif", 
                              lineHeight: 1.7, 
                              marginBottom: 6
                            }}>{d}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Urgent care callout */}
                    <div style={{ 
                      background: `linear-gradient(135deg, ${f.color}20 0%, ${f.color}05 100%)`,
                      border: `1.5px solid ${f.color}40`, 
                      borderRadius: 12, 
                      padding: "16px 18px", 
                      display: "flex", 
                      gap: 12, 
                      alignItems: "flex-start"
                    }}>
                      <span style={{ fontSize: 20, flexShrink: 0, animation: "pulse 1.5s infinite" }}>🚨</span>
                      <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 13, fontFamily: "'DM Sans', sans-serif", lineHeight: 1.7, margin: 0 }}>
                        <strong style={{ color: f.color, fontWeight: 700 }}>Urgent Care: </strong>
                        {f.urgent}
                      </p>
                    </div>

                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      <style>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.6;
          }
        }
      `}</style>

    </div>
  );
}
