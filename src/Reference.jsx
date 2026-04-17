// src/Reference.jsx
// Pop-up reference: periodic table + equations/constants sheet.
// Opens from a floating button that's always visible, so you can consult it
// at any time during practice — just like the real AP exam.

import React, { useState, useEffect } from "react";
import {
  ELEMENTS,
  LANTHANOIDS,
  ACTINOIDS,
  CATEGORY_COLORS,
  EQUATION_SECTIONS,
  CONSTANTS,
  CONVERSIONS,
} from "./ReferenceData.js";

// ------------------------------------------------------------
// FLOATING "REFERENCE" BUTTON
// ------------------------------------------------------------
export function ReferenceButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        position: "fixed",
        bottom: 24,
        right: 24,
        zIndex: 40,
        padding: "12px 18px",
        borderRadius: 999,
        border: "1px solid rgba(20, 184, 166, 0.4)",
        background: "rgba(15, 23, 42, 0.92)",
        color: "#14B8A6",
        fontSize: 14,
        fontWeight: 600,
        cursor: "pointer",
        boxShadow: "0 8px 24px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(20, 184, 166, 0.15)",
        backdropFilter: "blur(6px)",
        display: "flex",
        alignItems: "center",
        gap: 8,
      }}
      title="Periodic table & equation sheet (press R)"
    >
      <span style={{ fontSize: 16 }}>⚛</span>
      Reference
    </button>
  );
}

// ------------------------------------------------------------
// PERIODIC TABLE
// ------------------------------------------------------------
function ElementCell({ el }) {
  const cat = CATEGORY_COLORS[el.category] || CATEGORY_COLORS.transition;
  return (
    <div
      title={`${el.name} (${el.sym}) — ${cat.label}${el.mass ? `, ${el.mass} u` : ""}`}
      style={{
        gridRow: el.row,
        gridColumn: el.col,
        background: cat.bg,
        color: cat.fg,
        borderRadius: 4,
        padding: "3px 4px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: 0,
        cursor: "help",
        userSelect: "none",
      }}
    >
      <div style={{ fontSize: 8, opacity: 0.8, lineHeight: 1 }}>{el.n}</div>
      <div style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.1 }}>{el.sym}</div>
      <div style={{ fontSize: 7, opacity: 0.85, lineHeight: 1 }}>{el.mass || "—"}</div>
    </div>
  );
}

function MarkerCell({ symbol, row, col, color }) {
  // The "*" / "†" placeholder in the main table for lanthanoid/actinoid series
  return (
    <div
      style={{
        gridRow: row,
        gridColumn: col,
        background: color,
        color: "#F9FAFB",
        borderRadius: 4,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 16,
        fontWeight: 700,
        userSelect: "none",
      }}
    >
      {symbol}
    </div>
  );
}

function SeriesRow({ label, elements, marker, bgColor, fgColor }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(18, 1fr)",
        gap: 3,
        marginTop: 4,
      }}
    >
      {/* Col 1-2 left empty, col 3 shows the marker + label */}
      <div
        style={{
          gridColumn: "1 / span 3",
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-end",
          paddingRight: 8,
          fontSize: 11,
          color: "#94A3B8",
          fontStyle: "italic",
        }}
      >
        {marker} {label}
      </div>
      {elements.map((el, i) => (
        <div
          key={el.n}
          title={`${el.name} (${el.sym})${el.mass ? ` — ${el.mass} u` : ""}`}
          style={{
            gridColumn: i + 4, // cols 4 through 18 (15 elements)
            background: bgColor,
            color: fgColor,
            borderRadius: 4,
            padding: "3px 4px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            cursor: "help",
            userSelect: "none",
          }}
        >
          <div style={{ fontSize: 8, opacity: 0.8, lineHeight: 1 }}>{el.n}</div>
          <div style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.1 }}>{el.sym}</div>
          <div style={{ fontSize: 7, opacity: 0.85, lineHeight: 1 }}>{el.mass || "—"}</div>
        </div>
      ))}
    </div>
  );
}

function Legend() {
  const entries = [
    "alkali", "alkaline", "transition", "post",
    "metalloid", "nonmetal", "halogen", "noble",
    "lanthanide", "actinide",
  ];
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: 10,
        marginTop: 16,
        paddingTop: 12,
        borderTop: "1px solid rgba(148, 163, 184, 0.15)",
      }}
    >
      {entries.map(k => {
        const c = CATEGORY_COLORS[k];
        return (
          <div key={k} style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span
              style={{
                width: 14,
                height: 14,
                borderRadius: 3,
                background: c.bg,
                display: "inline-block",
              }}
            />
            <span style={{ fontSize: 11, color: "#CBD5E1" }}>{c.label}</span>
          </div>
        );
      })}
    </div>
  );
}

function PeriodicTable() {
  return (
    <div style={{ width: "100%" }}>
      {/* Main table: 7 rows × 18 cols */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(18, 1fr)",
          gridAutoRows: "minmax(42px, 1fr)",
          gap: 3,
        }}
      >
        {ELEMENTS.map(el => <ElementCell key={el.n} el={el} />)}
        {/* Series markers in main table */}
        <MarkerCell symbol="*"  row={6} col={3} color={CATEGORY_COLORS.lanthanide.bg} />
        <MarkerCell symbol="†"  row={7} col={3} color={CATEGORY_COLORS.actinide.bg} />
      </div>

      <SeriesRow
        label="Lanthanoids"
        marker="*"
        elements={LANTHANOIDS}
        bgColor={CATEGORY_COLORS.lanthanide.bg}
        fgColor={CATEGORY_COLORS.lanthanide.fg}
      />
      <SeriesRow
        label="Actinoids"
        marker="†"
        elements={ACTINOIDS}
        bgColor={CATEGORY_COLORS.actinide.bg}
        fgColor={CATEGORY_COLORS.actinide.fg}
      />

      <Legend />

      <div
        style={{
          marginTop: 12,
          fontSize: 11,
          color: "#64748B",
          fontStyle: "italic",
        }}
      >
        Hover any element for name and atomic mass. Masses match the College Board 2026 reference sheet;
        blank masses indicate no value is listed on the official sheet (radioactive elements without a
        stable long-lived isotope).
      </div>
    </div>
  );
}

// ------------------------------------------------------------
// EQUATIONS & CONSTANTS
// ------------------------------------------------------------
function EquationsPanel() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {EQUATION_SECTIONS.map(section => (
        <div key={section.title}>
          <h3
            style={{
              margin: "0 0 10px 0",
              fontSize: 13,
              fontWeight: 700,
              color: "#14B8A6",
              textTransform: "uppercase",
              letterSpacing: 1.2,
            }}
          >
            {section.title}
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {section.equations.map((eq, i) => (
              <div
                key={i}
                style={{
                  display: "grid",
                  gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.2fr)",
                  gap: 12,
                  padding: "8px 12px",
                  background: "rgba(20, 184, 166, 0.05)",
                  border: "1px solid rgba(20, 184, 166, 0.12)",
                  borderRadius: 6,
                }}
              >
                <div
                  style={{
                    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                    fontSize: 14,
                    color: "#F1F5F9",
                    fontWeight: 600,
                  }}
                >
                  {eq.formula}
                </div>
                <div style={{ fontSize: 12, color: "#94A3B8", alignSelf: "center" }}>
                  {eq.note}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Constants */}
      <div>
        <h3
          style={{
            margin: "0 0 10px 0",
            fontSize: 13,
            fontWeight: 700,
            color: "#F59E0B",
            textTransform: "uppercase",
            letterSpacing: 1.2,
          }}
        >
          Constants
        </h3>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 8,
          }}
        >
          {CONSTANTS.map((c, i) => (
            <div
              key={i}
              style={{
                padding: "8px 12px",
                background: "rgba(245, 158, 11, 0.05)",
                border: "1px solid rgba(245, 158, 11, 0.15)",
                borderRadius: 6,
              }}
            >
              <div
                style={{
                  fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                  fontSize: 13,
                  color: "#F1F5F9",
                  fontWeight: 600,
                }}
              >
                <span style={{ color: "#F59E0B" }}>{c.symbol}</span>
                {" = "}
                {c.value}
              </div>
              <div style={{ fontSize: 11, color: "#94A3B8", marginTop: 2 }}>{c.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Conversions */}
      <div>
        <h3
          style={{
            margin: "0 0 10px 0",
            fontSize: 13,
            fontWeight: 700,
            color: "#60A5FA",
            textTransform: "uppercase",
            letterSpacing: 1.2,
          }}
        >
          Unit Conversions
        </h3>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 8,
          }}
        >
          {CONVERSIONS.map((c, i) => (
            <div
              key={i}
              style={{
                padding: "8px 12px",
                background: "rgba(96, 165, 250, 0.05)",
                border: "1px solid rgba(96, 165, 250, 0.15)",
                borderRadius: 6,
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                fontSize: 13,
                color: "#F1F5F9",
              }}
            >
              {c}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ------------------------------------------------------------
// MODAL SHELL
// ------------------------------------------------------------
export function ReferenceModal({ open, onClose }) {
  const [tab, setTab] = useState("table"); // "table" | "equations"

  // Close on Escape key
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0, 0, 0, 0.7)",
        backdropFilter: "blur(4px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 50,
        padding: 20,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "min(1400px, 96vw)",
          height: "min(900px, 92vh)",
          background: "#0F172A",
          border: "1px solid rgba(20, 184, 166, 0.25)",
          borderRadius: 12,
          boxShadow: "0 20px 60px rgba(0, 0, 0, 0.6)",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "14px 20px",
            borderBottom: "1px solid rgba(148, 163, 184, 0.12)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div
              style={{
                fontSize: 16,
                fontWeight: 700,
                color: "#F1F5F9",
                letterSpacing: 0.3,
              }}
            >
              AP Chemistry Reference
            </div>
            {/* Tabs */}
            <div style={{ display: "flex", gap: 4, background: "rgba(15, 23, 42, 0.6)", padding: 4, borderRadius: 8 }}>
              <TabButton active={tab === "table"}     onClick={() => setTab("table")}>
                Periodic Table
              </TabButton>
              <TabButton active={tab === "equations"} onClick={() => setTab("equations")}>
                Equations & Constants
              </TabButton>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: "transparent",
              border: "1px solid rgba(148, 163, 184, 0.25)",
              color: "#CBD5E1",
              width: 32,
              height: 32,
              borderRadius: 6,
              cursor: "pointer",
              fontSize: 18,
              lineHeight: 1,
            }}
            title="Close (Esc)"
          >
            ×
          </button>
        </div>

        {/* Body */}
        <div style={{ flex: 1, overflow: "auto", padding: 20 }}>
          {tab === "table" ? <PeriodicTable /> : <EquationsPanel />}
        </div>
      </div>
    </div>
  );
}

function TabButton({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "6px 14px",
        borderRadius: 6,
        border: "none",
        background: active ? "rgba(20, 184, 166, 0.18)" : "transparent",
        color: active ? "#5EEAD4" : "#94A3B8",
        fontSize: 13,
        fontWeight: 600,
        cursor: "pointer",
      }}
    >
      {children}
    </button>
  );
}
