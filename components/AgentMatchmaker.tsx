"use client";

import { useState } from "react";
import Link from "next/link";

interface Recommendation {
  slug: string;
  title: string;
  category: string;
  price: number;
  reasoning: string;
}

const QUESTIONS = [
  {
    id: "challenge",
    label: "What's your primary challenge right now?",
    type: "select" as const,
    options: [
      "I spend too much time on repetitive tasks",
      "I need better research and intelligence gathering",
      "I want to automate my content creation and publishing",
      "I need to monitor and maintain my AI infrastructure",
      "I want to build a multi-agent system",
      "I'm just getting started with AI agents",
      "I want to sell AI agent services to clients",
      "I need better financial/revenue visibility",
    ],
  },
  {
    id: "tools",
    label: "What tools are you currently using?",
    type: "select" as const,
    options: [
      "OpenClaw (already set up)",
      "ChatGPT / Claude (web only, no API)",
      "n8n or Make for automation",
      "Notion / Obsidian for knowledge",
      "Discord or Telegram for communication",
      "Substack or another newsletter platform",
      "GitHub for code",
      "None yet — starting fresh",
    ],
  },
  {
    id: "teamSize",
    label: "How large is your team?",
    type: "select" as const,
    options: [
      "Just me (solo operator)",
      "2–5 people (small team)",
      "6–20 people (mid-size team)",
      "20+ people (organization)",
    ],
  },
  {
    id: "budget",
    label: "What's your monthly budget for AI tools?",
    type: "select" as const,
    options: [
      "Free only",
      "Under $50/month",
      "$50–$200/month",
      "$200–$500/month",
      "$500+/month",
    ],
  },
  {
    id: "technical",
    label: "How technical are you? (0 = non-technical, 10 = senior engineer)",
    type: "slider" as const,
    min: 0,
    max: 10,
    default: 5,
  },
];

const CATEGORY_COLORS: Record<string, string> = {
  Personas: "#8B5E3C",
  Skills: "#2D6A4F",
  Guides: "#1B4965",
  Services: "#6B3FA0",
};

export default function AgentMatchmaker() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | number>>({
    technical: 5,
  });
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<Recommendation[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const current = QUESTIONS[step];
  const isLast = step === QUESTIONS.length - 1;

  function handleAnswer(val: string | number) {
    setAnswers((prev) => ({ ...prev, [current.id]: val }));
  }

  function handleNext() {
    if (!answers[current.id] && current.type !== "slider") return;
    if (isLast) {
      submit();
    } else {
      setStep((s) => s + 1);
    }
  }

  async function submit() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers }),
      });
      if (!res.ok) throw new Error("Request failed");
      const data = await res.json();
      setResults(data.recommendations || []);
      setStep(QUESTIONS.length); // advance past questions
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setStep(0);
    setAnswers({ technical: 5 });
    setResults(null);
    setError(null);
  }

  const progressPct = Math.round((step / QUESTIONS.length) * 100);

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #fdf6ee 0%, #f5e6d0 100%)",
        border: "1px solid #d4a96a",
        borderRadius: 8,
        padding: "32px 40px",
        marginBottom: 40,
        fontFamily: "'Crimson Text', Georgia, serif",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: 16,
          marginBottom: open ? 24 : 0,
        }}
      >
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
            <span style={{ fontSize: "1.5rem" }}>🌿</span>
            <h2
              style={{
                fontSize: "1.375rem",
                fontWeight: 700,
                color: "#2c1810",
                margin: 0,
                letterSpacing: "-0.01em",
              }}
            >
              The Apothecary
            </h2>
          </div>
          <p
            style={{
              fontSize: "0.9375rem",
              color: "#5c3d2a",
              margin: 0,
              lineHeight: 1.5,
              maxWidth: 520,
            }}
          >
            Answer five questions and receive a curated prescription — the three
            products from the Orchard that best match your specific situation.
          </p>
        </div>

        {!open && (
          <button
            onClick={() => setOpen(true)}
            style={{
              background: "#8B5E3C",
              color: "#fdf6ee",
              border: "none",
              borderRadius: 4,
              padding: "12px 24px",
              fontSize: "0.9375rem",
              fontWeight: 600,
              cursor: "pointer",
              whiteSpace: "nowrap",
              flexShrink: 0,
              fontFamily: "inherit",
              letterSpacing: "0.02em",
            }}
          >
            Find My Agent →
          </button>
        )}
      </div>

      {/* Wizard */}
      {open && (
        <div>
          {/* Progress bar */}
          {step < QUESTIONS.length && (
            <div style={{ marginBottom: 24 }}>
              <div
                style={{
                  height: 3,
                  background: "rgba(44,24,16,0.12)",
                  borderRadius: 2,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${progressPct}%`,
                    background: "#8B5E3C",
                    transition: "width 0.3s ease",
                  }}
                />
              </div>
              <div
                style={{
                  fontSize: "0.75rem",
                  color: "#8B5E3C",
                  marginTop: 6,
                  fontFamily: "system-ui, sans-serif",
                }}
              >
                Question {step + 1} of {QUESTIONS.length}
              </div>
            </div>
          )}

          {/* Question phase */}
          {step < QUESTIONS.length && !loading && (
            <div>
              <p
                style={{
                  fontSize: "1.125rem",
                  fontWeight: 600,
                  color: "#2c1810",
                  marginBottom: 20,
                  lineHeight: 1.4,
                }}
              >
                {current.label}
              </p>

              {current.type === "select" && (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 8,
                    marginBottom: 24,
                  }}
                >
                  {current.options.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => handleAnswer(opt)}
                      style={{
                        textAlign: "left",
                        padding: "10px 16px",
                        borderRadius: 4,
                        border: `1px solid ${
                          answers[current.id] === opt ? "#8B5E3C" : "rgba(44,24,16,0.2)"
                        }`,
                        background:
                          answers[current.id] === opt
                            ? "rgba(139,94,60,0.12)"
                            : "rgba(255,255,255,0.6)",
                        color: "#2c1810",
                        fontSize: "0.9375rem",
                        cursor: "pointer",
                        fontFamily: "inherit",
                        transition: "all 0.15s",
                      }}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}

              {current.type === "slider" && (
                <div style={{ marginBottom: 24 }}>
                  <input
                    type="range"
                    min={current.min}
                    max={current.max}
                    value={Number(answers[current.id] ?? current.default)}
                    onChange={(e) => handleAnswer(Number(e.target.value))}
                    style={{
                      width: "100%",
                      accentColor: "#8B5E3C",
                      marginBottom: 8,
                    }}
                  />
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: "0.8125rem",
                      color: "#5c3d2a",
                      fontFamily: "system-ui, sans-serif",
                    }}
                  >
                    <span>0 — Non-technical</span>
                    <span
                      style={{
                        fontWeight: 700,
                        color: "#8B5E3C",
                        fontSize: "1rem",
                      }}
                    >
                      {answers[current.id] ?? current.default}
                    </span>
                    <span>10 — Engineer</span>
                  </div>
                </div>
              )}

              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <button
                  onClick={handleNext}
                  disabled={
                    current.type === "select" && !answers[current.id]
                  }
                  style={{
                    background:
                      current.type === "select" && !answers[current.id]
                        ? "rgba(139,94,60,0.3)"
                        : "#8B5E3C",
                    color: "#fdf6ee",
                    border: "none",
                    borderRadius: 4,
                    padding: "11px 24px",
                    fontSize: "0.9375rem",
                    fontWeight: 600,
                    cursor:
                      current.type === "select" && !answers[current.id]
                        ? "not-allowed"
                        : "pointer",
                    fontFamily: "inherit",
                  }}
                >
                  {isLast ? "Get My Prescription →" : "Next →"}
                </button>
                {step > 0 && (
                  <button
                    onClick={() => setStep((s) => s - 1)}
                    style={{
                      background: "transparent",
                      border: "none",
                      color: "#8B5E3C",
                      fontSize: "0.875rem",
                      cursor: "pointer",
                      fontFamily: "inherit",
                      textDecoration: "underline",
                    }}
                  >
                    ← Back
                  </button>
                )}
                <button
                  onClick={() => setOpen(false)}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: "rgba(44,24,16,0.4)",
                    fontSize: "0.875rem",
                    cursor: "pointer",
                    fontFamily: "inherit",
                    marginLeft: "auto",
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Loading */}
          {loading && (
            <div
              style={{
                textAlign: "center",
                padding: "40px 0",
                color: "#5c3d2a",
              }}
            >
              <div style={{ fontSize: "2rem", marginBottom: 12 }}>🌿</div>
              <p style={{ fontSize: "1rem", fontStyle: "italic" }}>
                Consulting the Apothecary…
              </p>
            </div>
          )}

          {/* Error */}
          {error && (
            <div style={{ color: "#c0392b", padding: "16px 0" }}>
              <p>{error}</p>
              <button
                onClick={reset}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "#8B5E3C",
                  cursor: "pointer",
                  fontFamily: "inherit",
                  textDecoration: "underline",
                }}
              >
                Try again
              </button>
            </div>
          )}

          {/* Results */}
          {results && results.length > 0 && (
            <div>
              <p
                style={{
                  fontSize: "1rem",
                  color: "#5c3d2a",
                  marginBottom: 20,
                  fontStyle: "italic",
                }}
              >
                Based on your answers, the Apothecary recommends:
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {results.map((rec, i) => (
                  <div
                    key={rec.slug}
                    style={{
                      background: "rgba(255,255,255,0.7)",
                      border: "1px solid rgba(139,94,60,0.25)",
                      borderRadius: 6,
                      padding: "20px 24px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        justifyContent: "space-between",
                        gap: 12,
                        marginBottom: 10,
                      }}
                    >
                      <div>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                            marginBottom: 4,
                          }}
                        >
                          <span
                            style={{
                              fontSize: "0.6875rem",
                              fontWeight: 700,
                              letterSpacing: "0.08em",
                              color: "rgba(44,24,16,0.45)",
                              fontFamily: "system-ui, sans-serif",
                              textTransform: "uppercase",
                            }}
                          >
                            #{i + 1}
                          </span>
                          {rec.category && (
                            <span
                              style={{
                                fontSize: "0.6875rem",
                                fontWeight: 600,
                                letterSpacing: "0.06em",
                                textTransform: "uppercase",
                                color: CATEGORY_COLORS[rec.category] || "#5c3d2a",
                                fontFamily: "system-ui, sans-serif",
                              }}
                            >
                              {rec.category}
                            </span>
                          )}
                        </div>
                        <h3
                          style={{
                            fontSize: "1.0625rem",
                            fontWeight: 700,
                            color: "#2c1810",
                            margin: 0,
                          }}
                        >
                          {rec.title}
                        </h3>
                      </div>
                      {rec.price > 0 && (
                        <span
                          style={{
                            fontSize: "1rem",
                            fontWeight: 600,
                            color: "#8B5E3C",
                            flexShrink: 0,
                          }}
                        >
                          ${rec.price}
                        </span>
                      )}
                      {rec.price === 0 && (
                        <span
                          style={{
                            fontSize: "0.875rem",
                            fontWeight: 600,
                            color: "#2D6A4F",
                            flexShrink: 0,
                          }}
                        >
                          Free
                        </span>
                      )}
                    </div>
                    <p
                      style={{
                        fontSize: "0.9375rem",
                        color: "#4a3025",
                        lineHeight: 1.6,
                        margin: "0 0 16px",
                      }}
                    >
                      {rec.reasoning}
                    </p>
                    <Link
                      href={`/products/${rec.slug}`}
                      style={{
                        display: "inline-block",
                        background: "#8B5E3C",
                        color: "#fdf6ee",
                        padding: "8px 18px",
                        borderRadius: 4,
                        fontSize: "0.875rem",
                        fontWeight: 600,
                        textDecoration: "none",
                        fontFamily: "system-ui, sans-serif",
                      }}
                    >
                      View Product →
                    </Link>
                  </div>
                ))}
              </div>

              <div
                style={{
                  marginTop: 20,
                  display: "flex",
                  gap: 16,
                  alignItems: "center",
                }}
              >
                <button
                  onClick={reset}
                  style={{
                    background: "transparent",
                    border: "1px solid rgba(139,94,60,0.4)",
                    color: "#8B5E3C",
                    borderRadius: 4,
                    padding: "8px 18px",
                    fontSize: "0.875rem",
                    cursor: "pointer",
                    fontFamily: "inherit",
                  }}
                >
                  Start Over
                </button>
                <button
                  onClick={() => setOpen(false)}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: "rgba(44,24,16,0.4)",
                    fontSize: "0.875rem",
                    cursor: "pointer",
                    fontFamily: "inherit",
                    textDecoration: "underline",
                  }}
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
