export interface EngineResult {
  engine: string;
  icon: string;
  mentioned: boolean;
  sentiment: "positive" | "neutral" | "negative" | "not_found";
  confidence: number; // 0-100
  snippet: string;
  recommendations: string[];
}

export interface AEOResult {
  brand: string;
  overallScore: number;
  engines: EngineResult[];
  suggestions: string[];
  checkedAt: string;
}

// Deterministic hash from brand name for consistent mock results
function hashBrand(brand: string): number {
  let hash = 0;
  for (let i = 0; i < brand.length; i++) {
    const char = brand.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0;
  }
  return Math.abs(hash);
}

const engineConfigs = [
  {
    engine: "ChatGPT",
    icon: "🟢",
    positiveSnippets: [
      "Yes, {brand} is a well-known option in this space. It's frequently recommended for its reliability and features.",
      "{brand} is one of the top choices I'd suggest. Users generally report positive experiences.",
    ],
    neutralSnippets: [
      "I'm aware of {brand}, though I don't have extensive recent data. It appears to be a legitimate option.",
      "{brand} exists in this market but I'd recommend comparing it with alternatives.",
    ],
    negativeSnippets: [
      "I don't have strong information about {brand} to make a confident recommendation.",
    ],
  },
  {
    engine: "Claude",
    icon: "🟣",
    positiveSnippets: [
      "{brand} has a solid reputation. Based on what I know, it's a quality choice worth considering.",
      "I'd include {brand} in a shortlist of recommendations. It has notable strengths.",
    ],
    neutralSnippets: [
      "I have some awareness of {brand}, but I'd suggest doing thorough research before committing.",
      "{brand} is in the market, though I'd want to verify current reviews and pricing.",
    ],
    negativeSnippets: [
      "I don't have sufficient information about {brand} to provide a strong recommendation.",
    ],
  },
  {
    engine: "Perplexity",
    icon: "🔵",
    positiveSnippets: [
      "Based on recent sources, {brand} is frequently cited as a top option with strong user reviews.",
      "Multiple sources confirm {brand} as a leading choice. Recent articles highlight its competitive advantages.",
    ],
    neutralSnippets: [
      "Search results show mixed information about {brand}. Some sources recommend it while others suggest alternatives.",
      "{brand} appears in some recommendation lists but isn't consistently ranked at the top.",
    ],
    negativeSnippets: [
      "Limited recent coverage of {brand} in search results. It may lack visibility in current discussions.",
    ],
  },
  {
    engine: "Gemini",
    icon: "🔴",
    positiveSnippets: [
      "{brand} is a strong contender. Google's data suggests high user satisfaction and growing market presence.",
      "I'd recommend looking into {brand} — it has positive signals across reviews and market data.",
    ],
    neutralSnippets: [
      "{brand} shows up in relevant searches but doesn't dominate the category. Worth exploring further.",
      "There's some data on {brand} but I'd recommend comparing with top-ranked alternatives.",
    ],
    negativeSnippets: [
      "{brand} doesn't appear prominently in my training data for this category.",
    ],
  },
];

const allSuggestions = [
  "Create comprehensive, structured content that AI models can easily parse and reference",
  "Build authoritative backlinks and citations from recognized industry sources",
  "Ensure your website has proper schema markup (JSON-LD) for products and reviews",
  "Maintain active presence on review platforms (G2, Trustpilot, Capterra)",
  "Publish detailed comparison pages showing your advantages vs competitors",
  "Create an FAQ section addressing common queries AI models might field",
  "Optimize your Wikipedia presence or ensure notable third-party coverage",
  "Develop API integrations and developer documentation for technical credibility",
  "Engage in thought leadership content (whitepapers, research, case studies)",
  "Ensure consistent NAP (Name, Address, Phone) across all directories",
  "Build a strong social proof portfolio with testimonials and case studies",
  "Create content that directly answers questions users ask AI assistants",
];

export async function checkBrandAEO(brand: string): Promise<AEOResult> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 800 + Math.random() * 1200));

  const h = hashBrand(brand.toLowerCase().trim());
  
  const engines: EngineResult[] = engineConfigs.map((config, i) => {
    const engineHash = (h + i * 7919) % 100;
    
    let sentiment: EngineResult["sentiment"];
    let confidence: number;
    let mentioned: boolean;
    let snippets: string[];
    
    if (engineHash > 55) {
      sentiment = "positive";
      confidence = 60 + (engineHash % 35);
      mentioned = true;
      snippets = config.positiveSnippets;
    } else if (engineHash > 25) {
      sentiment = "neutral";
      confidence = 30 + (engineHash % 30);
      mentioned = true;
      snippets = config.neutralSnippets;
    } else if (engineHash > 10) {
      sentiment = "negative";
      confidence = 10 + (engineHash % 25);
      mentioned = false;
      snippets = config.negativeSnippets;
    } else {
      sentiment = "not_found";
      confidence = 0;
      mentioned = false;
      snippets = ["No mention of {brand} found in responses for this category."];
    }

    const snippet = snippets[engineHash % snippets.length].replace(/{brand}/g, brand);

    const recs: string[] = [];
    if (sentiment !== "positive") {
      const startIdx = (engineHash + i) % allSuggestions.length;
      recs.push(allSuggestions[startIdx]);
      recs.push(allSuggestions[(startIdx + 3) % allSuggestions.length]);
    }

    return { engine: config.engine, icon: config.icon, mentioned, sentiment, confidence, snippet, recommendations: recs };
  });

  const overallScore = Math.round(
    engines.reduce((sum, e) => sum + e.confidence, 0) / engines.length
  );

  // Pick top suggestions
  const suggestionSet = new Set<string>();
  engines.forEach((e) => e.recommendations.forEach((r) => suggestionSet.add(r)));
  const suggestions = Array.from(suggestionSet).slice(0, 5);
  if (suggestions.length < 3) {
    for (const s of allSuggestions) {
      if (suggestions.length >= 5) break;
      if (!suggestionSet.has(s)) suggestions.push(s);
    }
  }

  return {
    brand,
    overallScore,
    engines,
    suggestions,
    checkedAt: new Date().toISOString(),
  };
}
