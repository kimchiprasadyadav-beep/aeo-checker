import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AEO Checker — Is AI Recommending Your Brand?",
  description: "Check if ChatGPT, Claude, Perplexity & Gemini recommend your product. Get your AI Engine Optimization score.",
  openGraph: {
    title: "AEO Checker — Is AI Recommending Your Brand?",
    description: "Check if ChatGPT, Claude, Perplexity & Gemini recommend your product.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#0a0a0f] antialiased">
        {children}
      </body>
    </html>
  );
}
