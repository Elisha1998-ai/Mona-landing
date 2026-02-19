"use client";

import { useState, useEffect } from "react";
import { Store, Package, BarChart2, FileText, ArrowRight, Zap, MessageCircle } from "lucide-react";

const HERO_MSGS = [
  { role: "user", text: "How did my store perform this week?" },
  { role: "bot", text: "You made ₦184,000 across 23 orders — up 18% from last week. Best seller: Ankara Tote Bag.", chips: ["See full report", "Top products", "Pending orders"] },
  { role: "user", text: "Generate invoices for all pending orders" },
  { role: "bot", text: "Done. 7 invoices generated and sent to customers. Follow up with unpaid ones?", chips: ["Yes, follow up", "Show pending", "Skip"] },
];

function t(dark: boolean, d: string, l: string) { return dark ? d : l; }

export function HeroMockup({ dark }: { dark: boolean }) {
  const [step, setStep] = useState(0);
  const [showTyping, setShowTyping] = useState(false);

  useEffect(() => {
    if (step >= HERO_MSGS.length) {
      const timeout = setTimeout(() => setStep(0), 4000);
      return () => clearTimeout(timeout);
    }
    const msg = HERO_MSGS[step];
    if (msg.role === "bot") {
      setShowTyping(true);
      const timer = setTimeout(() => { setShowTyping(false); setStep(s => s + 1); }, 1800);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => setStep(s => s + 1), 1400);
      return () => clearTimeout(timer);
    }
  }, [step]);

  const visible = HERO_MSGS.slice(0, step);

  const chromeBg   = t(dark, "#1a1a1a", "#e8e8e8");
  const shellBg    = t(dark, "#111",    "#f5f5f7");
  const sidebarBg  = t(dark, "#0d0d0d", "#fff");
  const border     = t(dark, "#222",    "#e5e7eb");
  const mainBg     = t(dark, "#0a0a0a", "#fff");
  const inputBg    = t(dark, "#1a1a1a", "#f9fafb");
  const textPrim   = t(dark, "#fff",    "#111");
  const textMuted  = t(dark, "#555",    "#9ca3af");
  const msgBotBg   = t(dark, "#1a1a1a", "#f9fafb");
  const msgBotCol  = t(dark, "#d1d5db", "#111");
  const chipBg     = t(dark, "#1a1a1a", "#fff");
  const chipBorder = t(dark, "#2a2a2a", "#e5e7eb");
  const chipCol    = t(dark, "#aaa",    "#374151");
  const dotCol     = t(dark, "#555",    "#9ca3af");
  const urlBg      = t(dark, "#1a1a1a", "#fff");
  const urlBorder  = t(dark, "#2a2a2a", "#ddd");
  const urlCol     = t(dark, "#555",    "#999");
  const navActive  = t(dark, "#1a2a4a", "#eff6ff");
  const statBg     = t(dark, "#1a1a1a", "#f9fafb");

  return (
    <div style={{ width: "100%", maxWidth: 780, borderRadius: 20, overflow: "hidden", boxShadow: t(dark, "0 0 0 1px rgba(255,255,255,0.06), 0 40px 80px rgba(0,0,0,0.6)", "0 40px 80px rgba(0,0,0,0.15)"), fontFamily: "Inter, sans-serif", userSelect: "none" }}>
      <div style={{ background: chromeBg, padding: "10px 16px", display: "flex", alignItems: "center", gap: 8, borderBottom: `1px solid ${border}` }}>
        <div style={{ display: "flex", gap: 6 }}>
          {["#ff5f57","#febc2e","#28c840"].map(c => <div key={c} style={{ width: 11, height: 11, borderRadius: "50%", background: c }} />)}
        </div>
        <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
          <div style={{ background: urlBg, border: `1px solid ${urlBorder}`, borderRadius: 6, padding: "3px 20px", fontSize: 11, color: urlCol, display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#2563eb" }} />
            app.mona.store
          </div>
        </div>
      </div>

      <div style={{ display: "flex", height: 480, background: shellBg }}>
        <div className="hidden sm:flex" style={{ width: 200, background: sidebarBg, borderRight: `1px solid ${border}`, flexDirection: "column", flexShrink: 0 }}>
          <div style={{ padding: "16px 16px 12px", borderBottom: `1px solid ${border}` }}>
            <span style={{ fontWeight: 800, fontSize: 16, color: "#2563eb", letterSpacing: "-0.5px" }}>mona.</span>
          </div>
          <div style={{ padding: "12px 14px", borderBottom: `1px solid ${border}` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 28, height: 28, borderRadius: 8, background: "#2563eb", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Store size={13} color="#fff" />
              </div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: textPrim }}>GoldByAmaka</div>
                <div style={{ fontSize: 10, color: textMuted }}>Online · 23 orders</div>
              </div>
            </div>
          </div>
          {[
            { Icon: MessageCircle, label: "Ask Mona", active: true },
            { Icon: BarChart2,     label: "Analytics",  active: false },
            { Icon: Package,       label: "Products",   active: false },
            { Icon: FileText,      label: "Orders",     active: false },
            { Icon: Zap,           label: "Marketing",  active: false },
          ].map(({ Icon, label, active }) => (
            <div key={label} style={{ display: "flex", alignItems: "center", gap: 8, padding: "9px 14px", background: active ? navActive : "transparent", borderLeft: active ? "2px solid #2563eb" : `2px solid transparent` }}>
              <Icon size={14} color={active ? "#2563eb" : textMuted} />
              <span style={{ fontSize: 12, fontWeight: active ? 600 : 400, color: active ? "#2563eb" : textMuted }}>{label}</span>
            </div>
          ))}
          <div style={{ marginTop: "auto", padding: "12px 14px", borderTop: `1px solid ${border}`, background: statBg }}>
            <div style={{ fontSize: 10, color: textMuted, marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.08em" }}>This week</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: textPrim, letterSpacing: "-0.5px" }}>₦184k</div>
            <div style={{ fontSize: 10, color: "#22c55e", fontWeight: 600 }}>↑ 18% vs last week</div>
          </div>
        </div>

        <div style={{ flex: 1, display: "flex", flexDirection: "column", background: mainBg }}>
          <div style={{ padding: "12px 20px", borderBottom: `1px solid ${border}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 28, height: 28, borderRadius: "50%", background: "#2563eb", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <MessageCircle size={13} color="#fff" />
              </div>
              <span style={{ fontSize: 13, fontWeight: 600, color: textPrim }}>Ask Mona</span>
              <span style={{ fontSize: 11, color: textMuted }}>AI Store Manager</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#22c55e" }} />
              <span style={{ fontSize: 11, color: textMuted }}>Online</span>
            </div>
          </div>

          <div style={{ flex: 1, padding: "16px 20px", display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 12, overflow: "hidden" }}>
            {visible.map((msg, i) => (
              <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: msg.role === "user" ? "flex-end" : "flex-start", gap: 6, flexShrink: 0 }}>
                {msg.role === "bot" && (
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <div style={{ width: 20, height: 20, borderRadius: "50%", background: "#2563eb", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <MessageCircle size={10} color="#fff" />
                    </div>
                    <span style={{ fontSize: 11, fontWeight: 600, color: textMuted }}>Mona</span>
                  </div>
                )}
                <div style={{ padding: "9px 14px", borderRadius: msg.role === "user" ? "16px 16px 4px 16px" : "4px 16px 16px 16px", background: msg.role === "user" ? "#2563eb" : msgBotBg, color: msg.role === "user" ? "#fff" : msgBotCol, fontSize: 12, lineHeight: 1.6, maxWidth: "82%", border: msg.role === "bot" ? `1px solid ${border}` : "none" }}>{msg.text}</div>
                {msg.chips && (
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {msg.chips.map((chip, ci) => (
                      <div key={ci} style={{ padding: "4px 10px", borderRadius: 100, border: `1px solid ${chipBorder}`, fontSize: 11, color: chipCol, background: chipBg, display: "flex", alignItems: "center", gap: 4 }}>
                        <ArrowRight size={9} color={textMuted} />{chip}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {showTyping && (
              <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
                <div style={{ width: 20, height: 20, borderRadius: "50%", background: "#2563eb", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <MessageCircle size={10} color="#fff" />
                </div>
                <div style={{ background: msgBotBg, border: `1px solid ${border}`, borderRadius: "4px 16px 16px 16px", padding: "10px 14px", display: "flex", gap: 4, alignItems: "center" }}>
                  {[0,1,2].map(i => <span key={i} style={{ width: 6, height: 6, borderRadius: "50%", background: dotCol, display: "inline-block", animation: "tdot 1.2s infinite", animationDelay: `${i*0.2}s` }} />)}
                </div>
              </div>
            )}
          </div>

          <div style={{ padding: "12px 16px", borderTop: `1px solid ${border}` }}>
            <div style={{ border: `1px solid ${border}`, borderRadius: 10, padding: "9px 14px", display: "flex", alignItems: "center", gap: 10, background: inputBg }}>
              <span style={{ flex: 1, fontSize: 12, color: textMuted }}>Ask Mona anything about your store...</span>
              <div style={{ width: 26, height: 26, borderRadius: 6, background: "#2563eb", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <ArrowRight size={11} color="#fff" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
