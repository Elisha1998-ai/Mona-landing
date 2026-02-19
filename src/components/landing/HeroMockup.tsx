
"use client";

import { useState, useEffect } from "react";
import { 
  Store, Package, BarChart2, FileText, ArrowRight, Zap, 
  MessageCircle, Sparkles, Send, Paperclip, MoreHorizontal, 
  Check, ChevronUp, Clock, Search, Command, ArrowUp
} from "lucide-react";

export function HeroMockup({ dark }: { dark: boolean }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  // Colors based on the provided UI image (Light-focused as per landing page)
  const bg = "#FFFFFF";
  const border = "#E5E7EB";
  const textPrim = "#111827";
  const textSec = "#6B7280";
  const purple = "#9333EA";
  const lightPurple = "#FAF5FF";
  const userMsgBg = "#F3F4F6";

  return (
    <div style={{ 
      width: "100%", 
      maxWidth: 840, 
      background: bg, 
      borderRadius: 16, 
      boxShadow: "0 20px 50px rgba(0,0,0,0.08), 0 0 0 1px rgba(0,0,0,0.03)",
      overflow: "hidden",
      fontFamily: "Inter, sans-serif",
      textAlign: "left"
    }}>
      {/* Top Bar */}
      <div style={{ 
        display: "flex", 
        alignItems: "center", 
        justifyContent: "space-between", 
        padding: "14px 20px", 
        borderBottom: `1px solid ${border}` 
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ color: purple }}>
            <Sparkles size={18} />
          </div>
          <span style={{ fontWeight: 600, fontSize: 14, color: textPrim }}>Ask Mona</span>
          <div style={{ 
            background: "#F3F4F6", 
            padding: "2px 8px", 
            borderRadius: 4, 
            fontSize: 11, 
            fontWeight: 500, 
            color: textSec 
          }}>
            Store AI Beta
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, color: purple, fontSize: 13, fontWeight: 500, cursor: "pointer" }}>
            <Check size={14} /> Save
          </div>
          <div style={{ color: textSec, cursor: "pointer" }}><Paperclip size={16} /></div>
          <div style={{ color: textSec, cursor: "pointer" }}><MoreHorizontal size={16} /></div>
        </div>
      </div>

      {/* Content Area */}
      <div style={{ padding: "40px 60px", minHeight: 480, display: "flex", flexDirection: "column", gap: 32 }}>
        
        {/* Timestamp */}
        <div style={{ textAlign: "center", fontSize: 11, color: "#9CA3AF", fontWeight: 500 }}>
          Today 4:08 PM
        </div>

        {/* User Message */}
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <div style={{ 
            background: userMsgBg, 
            padding: "10px 20px", 
            borderRadius: 20, 
            fontSize: 14, 
            color: textPrim,
            maxWidth: "80%"
          }}>
            How did my store perform this week?
          </div>
        </div>

        {/* AI Response */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ fontSize: 14, color: textSec, fontWeight: 500, display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ color: "#D1D5DB" }}>2 / 2</span>
            <ArrowRight size={12} />
          </div>
          <div style={{ 
            fontSize: 15, 
            lineHeight: 1.6, 
            color: textPrim, 
            maxWidth: "90%",
            position: "relative"
          }}>
            Your store performed exceptionally well this week. You made <span style={{ fontWeight: 700, borderBottom: `2px solid ${purple}` }}>₦184,000 across 23 orders</span>, which is an <span style={{ color: purple, fontWeight: 600 }}>18% increase</span> compared to last week. The <span style={{ color: purple }}>Ankara Tote Bag</span> remains your top-selling product, contributing to 35% of your total revenue.
            
            <div style={{ 
              position: "absolute", 
              top: -30, 
              left: 280, 
              background: "#FFF", 
              border: `1px solid ${border}`, 
              borderRadius: 8, 
              padding: "4px 10px", 
              boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
              display: "flex",
              alignItems: "center",
              gap: 6,
              fontSize: 11,
              fontWeight: 600
            }}>
              <MessageCircle size={12} /> Reply
            </div>
          </div>
        </div>

        {/* Suggestions Panel */}
        <div style={{ 
          background: "#FFF", 
          border: `1px solid ${border}`, 
          borderRadius: 12, 
          padding: "16px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.04)",
          display: "flex",
          flexDirection: "column",
          gap: 12
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#9CA3AF" }}>
            <div style={{ display: "flex", gap: 12 }}>
              <span style={{ display: "flex", alignItems: "center", gap: 4 }}><ChevronUp size={12} /> to navigate</span>
              <span style={{ display: "flex", alignItems: "center", gap: 4 }}><Command size={12} /> to select</span>
            </div>
            <span style={{ display: "flex", alignItems: "center", gap: 4 }}><span style={{ border: "1px solid #E5E7EB", padding: "0 4px", borderRadius: 3 }}>esc</span> to close</span>
          </div>

          {[
            "Show me a breakdown by product category",
            "What are my lowest performing items?",
            "Draft an email to customers who haven't ordered in 30 days",
            "Generate an invoice for the pending Ankara Tote orders"
          ].map((text, i) => (
            <div key={i} style={{ 
              display: "flex", 
              alignItems: "center", 
              gap: 10, 
              padding: "10px 12px", 
              borderRadius: 8, 
              fontSize: 13, 
              fontWeight: 500,
              background: i === 1 ? "#F9FAFB" : "transparent",
              color: textPrim,
              cursor: "pointer"
            }}>
              <ArrowRight size={14} color={i === 1 ? textPrim : "#9CA3AF"} />
              {text}
            </div>
          ))}

          <div style={{ 
            borderTop: `1px solid ${border}`, 
            paddingTop: 12, 
            display: "flex", 
            alignItems: "center", 
            justifyContent: "space-between" 
          }}>
            <span style={{ color: "#9CA3AF", fontSize: 13 }}>Ask a follow up question...</span>
            <div style={{ display: "flex", gap: 12, color: "#9CA3AF" }}>
              <Clock size={16} />
              <ArrowUp size={16} />
            </div>
          </div>
        </div>

        {/* Bottom Input Area */}
        <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ 
            background: lightPurple, 
            padding: "8px 16px", 
            borderRadius: "8px 8px 0 0", 
            borderBottom: `1px solid ${purple}`,
            color: purple,
            fontSize: 12,
            fontWeight: 600,
            display: "flex",
            alignItems: "center",
            gap: 8
          }}>
            <Zap size={14} /> /suggest insights for top products
          </div>
          <div style={{ 
            background: "#FFF", 
            border: `1px solid ${border}`, 
            borderRadius: 12, 
            padding: "12px 16px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxShadow: "0 4px 20px rgba(0,0,0,0.02)"
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ 
                background: "#F3F4F6", 
                padding: "4px 12px", 
                borderRadius: 100, 
                fontSize: 11, 
                fontWeight: 600, 
                color: purple,
                display: "flex",
                alignItems: "center",
                gap: 4
              }}>
                Speed <div style={{ width: 14, height: 8, background: purple, borderRadius: 10, position: "relative" }}><div style={{ width: 6, height: 6, background: "#FFF", borderRadius: "50%", position: "absolute", right: 1, top: 1 }} /></div>
              </div>
              <Paperclip size={18} color="#9CA3AF" />
              <Search size={18} color="#9CA3AF" />
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <ChevronUp size={18} color="#9CA3AF" />
              <div style={{ 
                background: "#F3F4F6", 
                width: 28, 
                height: 28, 
                borderRadius: 6, 
                display: "flex", 
                alignItems: "center", 
                justifyContent: "center",
                color: "#9CA3AF"
              }}>
                <Send size={14} />
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
