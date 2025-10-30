"use client";

import dayjs from "dayjs";
import { ExternalLink, Pin, PinOff } from "lucide-react";
import type { FollowUpRecord } from "./dashboard";
import type { NewsItem, SopCategory } from "@/lib/types";

interface NewsCardProps {
  item: NewsItem;
  followUps: FollowUpRecord[];
  onToggleFollowUp: (item: NewsItem, category: SopCategory) => void;
}

export function NewsCard({ item, followUps, onToggleFollowUp }: NewsCardProps) {
  const isFollowed = followUps.some((entry) => entry.link === item.link);
  const categoryClass = (category: SopCategory) => {
    switch (category) {
      case "Regulatory & Approval":
        return "pill regulatory";
      case "Market Launch & Commercial":
        return "pill market";
      case "Clinical & Evidence":
        return "pill clinical";
      case "Manufacturing & Supply":
        return "pill manufacturing";
      case "Strategy & Partnerships":
        return "pill strategy";
      case "Follow-up Required":
      default:
        return "pill follow-up";
    }
  };

  return (
    <article
      className="card"
      style={{
        padding: "1.5rem",
        border: isFollowed ? "1px solid rgba(217, 70, 239, 0.5)" : "1px solid rgba(148, 163, 184, 0.18)",
        background: isFollowed ? "rgba(76, 29, 149, 0.45)" : "rgba(15, 23, 42, 0.72)",
        transition: "border 0.2s ease"
      }}
    >
      <header style={{ display: "flex", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap" }}>
        <div>
          <h3 style={{ margin: 0, fontSize: "1.15rem", fontWeight: 600 }}>{item.title}</h3>
          <div style={{ display: "flex", gap: "0.8rem", marginTop: "0.35rem", color: "rgb(148 163 184)", fontSize: "0.85rem" }}>
            <span>{item.sourceName}</span>
            <span>•</span>
            <time dateTime={item.publishedAt.toISOString()}>{dayjs(item.publishedAt).format("MMM D, YYYY")}</time>
            <span>•</span>
            <span>Relevance score {item.relevanceScore}</span>
          </div>
        </div>
        <div style={{ display: "flex", gap: "0.6rem" }}>
          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="pill"
            style={{
              background: "rgba(15, 118, 110, 0.25)",
              border: "1px solid rgba(45, 212, 191, 0.45)",
              color: "rgb(153 246 228)"
            }}
          >
            View Source <ExternalLink size={14} />
          </a>
          <button
            type="button"
            onClick={() => onToggleFollowUp(item, item.categories[0])}
            className="pill follow-up"
            style={{
              background: isFollowed ? "rgba(217, 70, 239, 0.5)" : undefined,
              borderColor: isFollowed ? "rgba(217, 70, 239, 0.7)" : undefined,
              display: "flex",
              alignItems: "center",
              gap: "0.4rem"
            }}
          >
            {isFollowed ? (
              <>
                Unpin <PinOff size={16} />
              </>
            ) : (
              <>
                Pin follow-up <Pin size={16} />
              </>
            )}
          </button>
        </div>
      </header>

      <p style={{ marginTop: "1rem", color: "rgb(203 213 225)", lineHeight: 1.6 }}>{item.summary}</p>

      <footer style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", marginTop: "1.1rem" }}>
        {item.categories.map((category) => (
          <span key={category} className={categoryClass(category)}>
            {category}
          </span>
        ))}
      </footer>
    </article>
  );
}
