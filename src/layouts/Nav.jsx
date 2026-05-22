// src/layouts/Nav.jsx
import { useState } from "react";

const links = [
  { id: "home",       label: "Home" },
  { id: "chat",       label: "Health Chat" },
  { id: "outbreaks",  label: "Alerts" },
  { id: "firstaid",   label: "First Aid" },
  { id: "caregivers", label: "Find Care" },
];

export default function Nav({ page, setPage }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: "rgba(10,14,20,0.92)", backdropFilter: "blur(12px)",
      borderBottom: "1px solid rgba(255,255,255,0.07)", padding: "0 20px",
    }}>
      <div style={{
        maxWidth: 1100, margin: "0 auto", display: "flex",
        alignItems: "center", justifyContent: "space-between", height: 60,
      }}>
        {/* Logo */}
        <button onClick={() => setPage("home")} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: "linear-gradient(135deg, #10b981, #0ea5e9)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>
            🏥
          </div>
          <span style={{ color: "#fff", fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 17, letterSpacing: "-0.3px" }}>
            RuralCare <span style={{ color: "#10b981" }}>AI</span>
          </span>
        </button>

        {/* Desktop links */}
        <div style={{ display: "flex", gap: 4 }} className="desktop-nav">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => setPage(l.id)}
              style={{
                background: page === l.id ? "rgba(16,185,129,0.15)" : "none",
                border: "none", borderRadius: 8, padding: "6px 14px",
                color: page === l.id ? "#10b981" : "rgba(255,255,255,0.6)",
                cursor: "pointer", fontSize: 14,
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: page === l.id ? 600 : 400,
                transition: "all 0.2s",
              }}
            >
              {l.label}
            </button>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="mobile-menu-btn"
          style={{ display: "none", background: "none", border: "none", color: "#fff", fontSize: 22, cursor: "pointer" }}
        >
          ☰
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div style={{ background: "rgba(10,14,20,0.98)", borderTop: "1px solid rgba(255,255,255,0.07)", padding: "8px 20px 16px" }}>
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => { setPage(l.id); setMenuOpen(false); }}
              style={{
                display: "block", width: "100%", textAlign: "left",
                background: "none", border: "none",
                color: page === l.id ? "#10b981" : "rgba(255,255,255,0.7)",
                padding: "10px 0", fontSize: 15,
                fontFamily: "'DM Sans', sans-serif", cursor: "pointer",
              }}
            >
              {l.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
