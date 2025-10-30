import { describe, expect, it } from "vitest";
import { categorizeContent, matchesBiosimilarKeywords, scoreByKeywordDensity } from "@/lib/classification";

describe("biosimilar keyword matching", () => {
  it("detects biosimilar specific molecules", () => {
    const text = "Sandoz launches ranibizumab biosimilar in the EU";
    expect(matchesBiosimilarKeywords(text)).toBe(true);
  });

  it("ignores unrelated content", () => {
    const text = "Pfizer announces annual sustainability report";
    expect(matchesBiosimilarKeywords(text)).toBe(false);
  });
});

describe("SOP categorization", () => {
  it("assigns regulatory category when review keywords present", () => {
    const text = "FDA accepts BLA for biosimilar adalimumab";
    expect(categorizeContent(text)).toContain("Regulatory & Approval");
  });

  it("defaults to follow up when no categories match", () => {
    const text = "Corporate update on internal initiatives";
    expect(categorizeContent(text)).toContain("Follow-up Required");
  });
});

describe("relevance scoring", () => {
  it("increases with keyword density", () => {
    const base = scoreByKeywordDensity("biosimilar launch announcement");
    const enriched = scoreByKeywordDensity("biosimilar launch announcement with FDA approval and partnership");
    expect(enriched).toBeGreaterThan(base);
  });
});
