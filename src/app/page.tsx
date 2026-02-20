"use client";

import { useState } from "react";
import { checkBrandAEO, type AEOResult } from "@/lib/mock-engines";

function ScoreRing({ score }: { score: number }) {
  const circumference = 2 * Math.PI * 45;
  const offset = circumference - (score / 100) * circumference;
  const color = score >= 70 ? "#22c55e" : score >= 40 ? "#eab308" : "#ef4444";

  return (
    <div className="relative w-40 h-40 mx-auto">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="45" fill="none" stroke="#1e1e2e" strokeWidth="8" />
        <circle
          cx="50" cy="50" r="45" fill="none"
          stroke={color} strokeWidth="8" strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="animate-score-fill transition-all duration-1000"
          style={{ "--score-offset": offset } as React.CSSProperties}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-bold" style={{ color }}>{score}</span>
        <span className="text-xs text-gray-400">/ 100</span>
      </div>
    </div>
  );
}

function SentimentBadge({ sentiment }: { sentiment: string }) {
  const styles: Record<string, string> = {
    positive: "bg-green-500/20 text-green-400 border-green-500/30",
    neutral: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    negative: "bg-red-500/20 text-red-400 border-red-500/30",
    not_found: "bg-gray-500/20 text-gray-400 border-gray-500/30",
  };
  const labels: Record<string, string> = {
    positive: "✓ Recommended",
    neutral: "~ Mentioned",
    negative: "✗ Weak",
    not_found: "— Not Found",
  };
  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${styles[sentiment]}`}>
      {labels[sentiment]}
    </span>
  );
}

export default function Home() {
  const [brand, setBrand] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AEOResult | null>(null);

  const handleCheck = async () => {
    if (!brand.trim()) return;
    setLoading(true);
    setResult(null);
    const res = await checkBrandAEO(brand.trim());
    setResult(res);
    setLoading(false);
  };

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-600/20 via-transparent to-cyan-500/10" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-violet-600/20 rounded-full blur-[120px]" />
        
        <div className="relative max-w-4xl mx-auto px-4 pt-20 pb-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-sm mb-8">
            <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
            AI Engine Optimization
          </div>
          
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight mb-6">
            Is AI{" "}
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              recommending
            </span>{" "}
            your brand?
          </h1>
          
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-12">
            ChatGPT now has shopping. Claude answers product questions. Perplexity drives purchase decisions.
            Check if AI engines know and recommend your brand — before your competitors do.
          </p>

          {/* Input */}
          <div className="max-w-xl mx-auto flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleCheck()}
              placeholder="Enter brand name or URL..."
              className="flex-1 px-5 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/50 transition-all"
            />
            <button
              onClick={handleCheck}
              disabled={loading || !brand.trim()}
              className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-600 text-white font-semibold hover:from-violet-500 hover:to-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all animate-pulse-glow whitespace-nowrap"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="w-5 h-5 animate-spin" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Checking...
                </span>
              ) : (
                "Check AEO Score"
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Loading state */}
      {loading && (
        <div className="max-w-4xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {["ChatGPT", "Claude", "Perplexity", "Gemini"].map((name, i) => (
              <div key={name} className={`animate-fade-in stagger-${i + 1} opacity-0 p-6 rounded-2xl bg-white/5 border border-white/10`}>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-full bg-white/10 animate-pulse" />
                  <span className="text-gray-400">{name}</span>
                </div>
                <div className="space-y-2">
                  <div className="h-3 bg-white/10 rounded animate-pulse w-3/4" />
                  <div className="h-3 bg-white/10 rounded animate-pulse w-1/2" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Results */}
      {result && !loading && (
        <div className="max-w-4xl mx-auto px-4 pb-20 animate-fade-in">
          {/* Score */}
          <div className="text-center mb-12">
            <ScoreRing score={result.overallScore} />
            <h2 className="text-2xl font-bold mt-4">
              AEO Score for <span className="text-violet-400">{result.brand}</span>
            </h2>
            <p className="text-gray-400 mt-1">
              {result.overallScore >= 70
                ? "Great! AI engines are recommending your brand."
                : result.overallScore >= 40
                ? "Moderate visibility. There's room to improve."
                : "Low AI visibility. Your brand needs AEO work."}
            </p>
          </div>

          {/* Engine Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
            {result.engines.map((engine, i) => (
              <div
                key={engine.engine}
                className={`animate-fade-in stagger-${i + 1} opacity-0 p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-violet-500/30 transition-all`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{engine.icon}</span>
                    <span className="font-semibold text-lg">{engine.engine}</span>
                  </div>
                  <SentimentBadge sentiment={engine.sentiment} />
                </div>
                
                <div className="mb-3">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-400">Confidence</span>
                    <span className="text-gray-300">{engine.confidence}%</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-1000 ease-out"
                      style={{
                        width: `${engine.confidence}%`,
                        background: engine.confidence >= 60
                          ? "linear-gradient(to right, #22c55e, #4ade80)"
                          : engine.confidence >= 30
                          ? "linear-gradient(to right, #eab308, #facc15)"
                          : "linear-gradient(to right, #ef4444, #f87171)",
                      }}
                    />
                  </div>
                </div>

                <p className="text-sm text-gray-400 leading-relaxed italic">
                  &ldquo;{engine.snippet}&rdquo;
                </p>
              </div>
            ))}
          </div>

          {/* Suggestions */}
          <div className="rounded-2xl bg-gradient-to-br from-violet-500/10 to-cyan-500/10 border border-white/10 p-8">
            <h3 className="text-xl font-bold mb-1">💡 How to improve your AEO score</h3>
            <p className="text-sm text-gray-400 mb-6">Actionable steps to get AI engines recommending your brand</p>
            <div className="space-y-3">
              {result.suggestions.map((s, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-violet-500/20 text-violet-300 flex items-center justify-center text-xs font-bold mt-0.5">
                    {i + 1}
                  </span>
                  <span className="text-gray-300">{s}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <button
              onClick={() => { setResult(null); setBrand(""); }}
              className="px-6 py-3 rounded-xl border border-white/10 text-gray-400 hover:text-white hover:border-white/20 transition-all"
            >
              Check another brand →
            </button>
          </div>
        </div>
      )}

      {/* Features section (shown when no result) */}
      {!result && !loading && (
        <div className="max-w-4xl mx-auto px-4 py-16">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { icon: "🤖", title: "4 AI Engines", desc: "Check ChatGPT, Claude, Perplexity & Gemini simultaneously" },
              { icon: "📊", title: "AEO Score", desc: "Get a clear 0-100 score with per-engine breakdown" },
              { icon: "🚀", title: "Actionable Tips", desc: "Specific suggestions to improve your AI visibility" },
            ].map((f) => (
              <div key={f.title} className="text-center p-6 rounded-2xl bg-white/[0.03] border border-white/10">
                <div className="text-3xl mb-3">{f.icon}</div>
                <h3 className="font-semibold mb-1">{f.title}</h3>
                <p className="text-sm text-gray-400">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 text-center text-sm text-gray-500">
        <p>
          Day 1 of{" "}
          <a href="https://github.com/kimchiprasadyadav-beep" className="text-violet-400 hover:underline">
            100 Apps in 100 Days
          </a>{" "}
          — Built with Next.js & Tailwind
        </p>
      </footer>
    </main>
  );
}
