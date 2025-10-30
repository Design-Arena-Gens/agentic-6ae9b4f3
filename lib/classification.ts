import { BIOSIMILAR_KEYWORDS } from "./sources";
import type { NewsItem, RawNewsItem, SopCategory } from "./types";

export const CATEGORY_KEYWORDS: Record<SopCategory, string[]> = {
  "Regulatory & Approval": [
    "approval",
    "authorized",
    "fda",
    "ema",
    "mhra",
    "submission",
    "accepted",
    "review",
    "bior",
    "regulatory"
  ],
  "Market Launch & Commercial": [
    "launch",
    "commercial",
    "market",
    "availability",
    "pricing",
    "reimbursement",
    "sales",
    "supply"
  ],
  "Clinical & Evidence": [
    "phase",
    "trial",
    "study",
    "data",
    "efficacy",
    "safety",
    "comparative"
  ],
  "Manufacturing & Supply": [
    "manufacturing",
    "facility",
    "supply",
    "production",
    "scaling",
    "capacity"
  ],
  "Strategy & Partnerships": [
    "collaboration",
    "partnership",
    "agreement",
    "alliance",
    "distribution",
    "licence",
    "licensing",
    "strategic"
  ],
  "Follow-up Required": [
    "milestone",
    "deadline",
    "update",
    "follow up",
    "next step",
    "timeline",
    "implementation"
  ]
};

export function matchesBiosimilarKeywords(input: string): boolean {
  const content = input.toLowerCase();
  return BIOSIMILAR_KEYWORDS.some((keyword) => content.includes(keyword.toLowerCase()));
}

export function categorizeContent(text: string): SopCategory[] {
  const normalized = text.toLowerCase();
  const matches: SopCategory[] = [];

  for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS) as [SopCategory, string[]][]) {
    if (keywords.some((keyword) => normalized.includes(keyword))) {
      matches.push(category);
    }
  }

  if (matches.length === 0) {
    matches.push("Follow-up Required");
  } else if (!matches.includes("Follow-up Required") && normalized.includes("follow")) {
    matches.push("Follow-up Required");
  }

  return matches;
}

export function scoreByKeywordDensity(text: string): number {
  const normalized = text.toLowerCase();
  let score = 0;
  for (const keyword of BIOSIMILAR_KEYWORDS) {
    if (normalized.includes(keyword)) {
      score += 2;
    }
  }
  for (const keywords of Object.values(CATEGORY_KEYWORDS)) {
    for (const keyword of keywords) {
      if (normalized.includes(keyword)) {
        score += 1;
      }
    }
  }
  return score;
}

export function normalizeSummary(item: RawNewsItem): string {
  if (item.contentSnippet) {
    return item.contentSnippet.replace(/\s+/g, " ").trim();
  }
  return item.title;
}

export function groupByCategory(items: NewsItem[]): Record<SopCategory, NewsItem[]> {
  const result: Record<SopCategory, NewsItem[]> = {
    "Regulatory & Approval": [],
    "Market Launch & Commercial": [],
    "Clinical & Evidence": [],
    "Manufacturing & Supply": [],
    "Strategy & Partnerships": [],
    "Follow-up Required": []
  };

  items.forEach((item) => {
    item.categories.forEach((category) => {
      result[category].push(item);
    });
  });

  return result;
}
