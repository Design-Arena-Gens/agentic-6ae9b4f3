"use client";

import { useMemo } from "react";
import { groupByCategory } from "@/lib/classification";
import type { NewsItem, SopCategory } from "@/lib/types";
import type { FollowUpRecord } from "./dashboard";
import { NewsCard } from "./news-card";

const CATEGORY_ORDER: SopCategory[] = [
  "Regulatory & Approval",
  "Market Launch & Commercial",
  "Clinical & Evidence",
  "Manufacturing & Supply",
  "Strategy & Partnerships",
  "Follow-up Required"
];

interface NewsListProps {
  items: NewsItem[];
  followUps: FollowUpRecord[];
  onToggleFollowUp: (item: NewsItem, category: SopCategory) => void;
}

export function NewsList({ items, followUps, onToggleFollowUp }: NewsListProps) {
  const grouped = useMemo(() => groupByCategory(items), [items]);

  if (items.length === 0) {
    return (
      <section className="card" style={{ padding: "2rem", textAlign: "center" }}>
        <h3 style={{ margin: 0, fontSize: "1.2rem" }}>No signals match the current filters</h3>
        <p style={{ color: "rgb(148 163 184)", fontSize: "0.95rem" }}>
          Adjust search terms, widen the recency window, or include additional SOP categories.
        </p>
      </section>
    );
  }

  return (
    <section className="grid" style={{ gap: "1.5rem" }}>
      {CATEGORY_ORDER.map((category) => {
        const bucket = grouped[category];
        if (!bucket || bucket.length === 0) return null;

        return (
          <div key={category} className="card" style={{ padding: "1.6rem" }}>
            <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.2rem" }}>
              <h2 style={{ margin: 0, fontSize: "1.35rem", fontWeight: 600 }}>{category}</h2>
              <span style={{ color: "rgb(148 163 184)", fontSize: "0.85rem" }}>{bucket.length} updates</span>
            </header>
            <div className="grid">
              {bucket.map((item) => (
                <NewsCard key={`${category}-${item.link}`} item={item} followUps={followUps} onToggleFollowUp={onToggleFollowUp} />
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}
