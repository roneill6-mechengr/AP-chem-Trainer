// src/Calculator.jsx
// A chemistry-friendly expression calculator.
// Uses math.js to parse expressions; supports scientific notation, log, ln, sqrt, etc.

import React, { useState, useRef, useEffect } from "react";
import { evaluate } from "mathjs";

// ------------------------------------------------------------
// FLOATING "CALCULATOR" BUTTON — sits to the left of the reference button
// ------------------------------------------------------------
export function CalculatorButton({ onClick }) {
    return (
        <button
            onClick={onClick}
            style={{
                position: "fixed",
                bottom: 24,
                right: 160,  // to the left of the Reference button
                zIndex: 40,
                padding: "12px 18px",
                borderRadius: 999,
                border: "1px solid rgba(245, 158, 11, 0.4)",
                background: "rgba(15, 23, 42, 0.92)",
                color: "#F59E0B",
                fontSize: 14,
                fontWeight: 600,
                cursor: "pointer",
                boxShadow: "0 8px 24px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(245, 158, 11, 0.15)",
                backdropFilter: "blur(6px)",
                display: "flex",
                alignItems: "center",
                gap: 8,
            }}
            title="Calculator (press C)"
        >
            <span style={{ fontSize: 16 }}>🧮</span>
            Calculator
        </button>
    );
}

// ------------------------------------------------------------
// FORMAT a result for display
// ------------------------------------------------------------
function formatResult(value) {
    if (typeof value !== "number") return String(value);
    if (!isFinite(value)) return "Infinity";
    // Use scientific notation for very small or very large numbers
    const abs = Math.abs(value);
    if (abs !== 0 && (abs < 0.001 || abs >= 1e6)) {
        return value.toExponential(4);
    }
    // Otherwise show up to 6 significant digits
    return Number(value.toPrecision(6)).toString();
}

// ------------------------------------------------------------
// CALCULATOR PANEL
// ------------------------------------------------------------
export function CalculatorModal({ open, onClose }) {
    const [input, setInput] = useState("");
    const [history, setHistory] = useState([]); // [{ expr, result }]
    const [error, setError] = useState("");
    const inputRef = useRef(null);
    const historyEndRef = useRef(null);

    // Focus input when modal opens
    useEffect(() => {
        if (open && inputRef.current) {
            inputRef.current.focus();
        }
    }, [open]);

    // Auto-scroll history to bottom on new entry
    useEffect(() => {
        if (historyEndRef.current) {
            historyEndRef.current.scrollIntoView({ behavior: "smooth", block: "end" });
        }
    }, [history]);

    // Close on Escape key
    useEffect(() => {
        if (!open) return;
        const onKey = (e) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open, onClose]);

    const handleSubmit = () => {
        const expr = input.trim();
        if (!expr) return;
        try {
            // Replace "ans" with the last result for convenience
            let processedExpr = expr;
            if (history.length > 0) {
                const lastResult = history[history.length - 1].result;
                processedExpr = expr.replace(/\bans\b/g, `(${lastResult})`);
            }
            const result = evaluate(processedExpr);
            const formatted = formatResult(result);
            setHistory(prev => [...prev, { expr, result: formatted }]);
            setInput("");
            setError("");
        } catch (err) {
            setError(err.message || "Invalid expression");
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            handleSubmit();
        } else if (e.key === "ArrowUp" && history.length > 0 && !input) {
            // Recall last expression for editing
            setInput(history[history.length - 1].expr);
        }
    };

    const clearHistory = () => {
        setHistory([]);
        setError("");
        if (inputRef.current) inputRef.current.focus();
    };

    const insertAtCursor = (text) => {
        setInput(prev => prev + text);
        if (inputRef.current) inputRef.current.focus();
    };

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
                    width: "min(540px, 96vw)",
                    height: "min(680px, 92vh)",
                    background: "#0F172A",
                    border: "1px solid rgba(245, 158, 11, 0.25)",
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
                    <div
                        style={{
                            fontSize: 16,
                            fontWeight: 700,
                            color: "#F1F5F9",
                            letterSpacing: 0.3,
                            display: "flex",
                            alignItems: "center",
                            gap: 10,
                        }}
                    >
                        <span>🧮</span> Calculator
                    </div>
                    <div style={{ display: "flex", gap: 8 }}>
                        <button
                            onClick={clearHistory}
                            disabled={history.length === 0}
                            style={{
                                background: "transparent",
                                border: "1px solid rgba(148, 163, 184, 0.25)",
                                color: history.length === 0 ? "#475569" : "#CBD5E1",
                                padding: "4px 10px",
                                borderRadius: 6,
                                cursor: history.length === 0 ? "not-allowed" : "pointer",
                                fontSize: 11,
                            }}
                        >
                            clear
                        </button>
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
                </div>

                {/* History area */}
                <div
                    style={{
                        flex: 1,
                        overflow: "auto",
                        padding: 20,
                        fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                        fontSize: 14,
                    }}
                >
                    {history.length === 0 && !error && (
                        <div style={{ color: "#64748B", fontFamily: "inherit", fontSize: 12, lineHeight: 1.6 }}>
                            <div style={{ color: "#94A3B8", marginBottom: 8, fontWeight: 600 }}>Examples:</div>
                            <div>• <code style={{ color: "#F59E0B" }}>2.5 * 3e-4</code> — basic arithmetic with scientific notation</div>
                            <div>• <code style={{ color: "#F59E0B" }}>-log(3.2e-3)</code> — pH from [H⁺]</div>
                            <div>• <code style={{ color: "#F59E0B" }}>10^(-4.2)</code> — [H⁺] from pH</div>
                            <div>• <code style={{ color: "#F59E0B" }}>ln(2) / 0.0231</code> — half-life from k</div>
                            <div>• <code style={{ color: "#F59E0B" }}>sqrt(1.2e-8)</code> — square root</div>
                            <div>• <code style={{ color: "#F59E0B" }}>(0.05^2) / 0.1</code> — equilibrium expressions</div>
                            <div style={{ marginTop: 10, color: "#64748B", fontSize: 11 }}>
                                Type <code style={{ color: "#14B8A6" }}>ans</code> to reference the last result. Press <kbd>↑</kbd> to recall last expression.
                            </div>
                        </div>
                    )}

                    {history.map((entry, i) => (
                        <div key={i} style={{ marginBottom: 14 }}>
                            <div style={{ color: "#94A3B8" }}>
                                <span style={{ color: "#475569" }}>{">"} </span>
                                {entry.expr}
                            </div>
                            <div style={{ color: "#F59E0B", marginLeft: 16, fontWeight: 600 }}>
                                = {entry.result}
                            </div>
                        </div>
                    ))}

                    {error && (
                        <div style={{ color: "#EF4444", marginBottom: 14 }}>
                            Error: {error}
                        </div>
                    )}

                    <div ref={historyEndRef} />
                </div>

                {/* Quick-insert button row */}
                <div
                    style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 6,
                        padding: "10px 20px",
                        borderTop: "1px solid rgba(148, 163, 184, 0.08)",
                    }}
                >
                    {["log(", "ln(", "sqrt(", "10^(", "e^(", "^2", "*10^", "ans"].map(btn => (
                        <button
                            key={btn}
                            onClick={() => insertAtCursor(btn)}
                            style={{
                                background: "rgba(30, 41, 59, 0.8)",
                                border: "1px solid rgba(148, 163, 184, 0.15)",
                                color: "#CBD5E1",
                                padding: "4px 10px",
                                borderRadius: 6,
                                fontSize: 12,
                                fontFamily: "ui-monospace, monospace",
                                cursor: "pointer",
                            }}
                        >
                            {btn}
                        </button>
                    ))}
                </div>

                {/* Input area */}
                <div
                    style={{
                        padding: "14px 20px",
                        borderTop: "1px solid rgba(148, 163, 184, 0.12)",
                        background: "rgba(15, 23, 42, 0.6)",
                    }}
                >
                    <input
                        ref={inputRef}
                        type="text"
                        value={input}
                        onChange={(e) => { setInput(e.target.value); setError(""); }}
                        onKeyDown={handleKeyDown}
                        placeholder="type an expression and press Enter"
                        style={{
                            width: "100%",
                            padding: "10px 14px",
                            borderRadius: 8,
                            border: "1px solid rgba(148, 163, 184, 0.25)",
                            background: "#0A1628",
                            color: "#F1F5F9",
                            fontSize: 15,
                            fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                            outline: "none",
                        }}
                    />
                </div>
            </div>
        </div>
    );
}