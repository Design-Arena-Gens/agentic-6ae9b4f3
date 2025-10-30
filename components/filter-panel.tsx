"use client";

import type { SopCategory, SourceDefinition } from "@/lib/types";
import { CheckCircle, Filter, RefreshCw, Search, Target } from "lucide-react";

const CATEGORY_COLORS: Record<SopCategory, string> = {
  "Regulatory & Approval": "pill regulatory",
  "Market Launch & Commercial": "pill market",
  "Clinical & Evidence": "pill clinical",
  "Manufacturing & Supply": "pill manufacturing",
  "Strategy & Partnerships": "pill strategy",
  "Follow-up Required": "pill follow-up"
};

interface FilterPanelProps {
  recencyDays: number;
  onRecencyChange: (value: number) => void;
  selectedCategories: SopCategory[];
  onCategoryToggle: (category: SopCategory) => void;
  selectedSources: string[];
  onSourceToggle: (sourceId: string) => void;
  followUpOnly: boolean;
  onFollowUpOnlyChange: (value: boolean) => void;
  search: string;
  onSearchChange: (value: string) => void;
  sources: SourceDefinition[];
  followUpCount: number;
  onFollowUpReset: () => void;
}

export function FilterPanel({
  recencyDays,
  onRecencyChange,
  selectedCategories,
  onCategoryToggle,
  selectedSources,
  onSourceToggle,
  followUpOnly,
  onFollowUpOnlyChange,
  search,
  onSearchChange,
  sources,
  followUpCount,
  onFollowUpReset
}: FilterPanelProps) {
  return (
    <section className="card" style={{ padding: "1.8rem" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
          <Filter size={20} color="rgb(56 189 248)" />
          <h2 style={{ margin: 0, fontSize: "1.2rem" }}>Signal Controls</h2>
        </div>
        <span style={{ color: "rgb(148 163 184)", fontSize: "0.85rem" }}>Tune monitoring scope and SOP focus</span>
      </header>

      <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1.25rem" }}>
        <div>
          <label htmlFor="search" style={{ display: "block", color: "rgb(148 163 184)", fontSize: "0.85rem" }}>
            <Search size={14} style={{ marginRight: "0.35rem" }} /> Keyword focus
          </label>
          <div
            style={{
              marginTop: "0.45rem",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              background: "rgba(30, 41, 59, 0.8)",
              borderRadius: "10px",
              border: "1px solid rgba(148, 163, 184, 0.25)",
              padding: "0.6rem 0.8rem"
            }}
          >
            <Search size={18} color="rgb(148 163 184)" />
            <input
              id="search"
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="biosimilar, trastuzumab, launch..."
              style={{
                border: "none",
                outline: "none",
                background: "transparent",
                color: "white",
                flex: 1,
                fontSize: "0.95rem"
              }}
            />
          </div>
        </div>

        <div>
          <label htmlFor="recency" style={{ display: "flex", alignItems: "center", gap: "0.35rem", color: "rgb(148 163 184)", fontSize: "0.85rem" }}>
            <Target size={14} /> Recency window (days)
          </label>
          <input
            id="recency"
            type="range"
            min={7}
            max={180}
            value={recencyDays}
            onChange={(event) => onRecencyChange(Number(event.target.value))}
            style={{ width: "100%", marginTop: "0.75rem" }}
          />
          <div style={{ textAlign: "right", fontSize: "0.8rem", color: "rgb(148 163 184)" }}>{recencyDays} days</div>
        </div>

        <div>
          <span style={{ color: "rgb(148 163 184)", fontSize: "0.85rem" }}>SOP categories</span>
          <div className="grid" style={{ marginTop: "0.65rem" }}>
            {(Object.keys(CATEGORY_COLORS) as SopCategory[]).map((category) => (
              <button
                key={category}
                type="button"
                className={CATEGORY_COLORS[category]}
                style={{
                  justifyContent: "space-between",
                  background: selectedCategories.includes(category)
                    ? "rgba(56, 189, 248, 0.25)"
                    : undefined,
                  borderColor: selectedCategories.includes(category)
                    ? "rgba(56, 189, 248, 0.55)"
                    : undefined
                }}
                onClick={() => onCategoryToggle(category)}
              >
                <span>{category}</span>
                {selectedCategories.includes(category) && <CheckCircle size={16} />}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span style={{ color: "rgb(148 163 184)", fontSize: "0.85rem" }}>Companies</span>
          <div className="grid" style={{ marginTop: "0.65rem" }}>
            {sources.map((source) => (
              <button
                key={source.id}
                type="button"
                className="pill"
                style={{
                  justifyContent: "space-between",
                  background: selectedSources.includes(source.id)
                    ? "rgba(96, 165, 250, 0.25)"
                    : "rgba(51, 65, 85, 0.25)",
                  border: "1px solid rgba(148, 163, 184, 0.4)",
                  color: "rgb(226 232 240)"
                }}
                onClick={() => onSourceToggle(source.id)}
              >
                <span>{source.name}</span>
                {selectedSources.includes(source.id) && <CheckCircle size={16} />}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span style={{ color: "rgb(148 163 184)", fontSize: "0.85rem" }}>Follow-up queue</span>
          <div
            className="card"
            style={{
              marginTop: "0.65rem",
              padding: "1rem",
              background: "rgba(88, 28, 135, 0.35)",
              border: "1px solid rgba(168, 85, 247, 0.4)"
            }}
          >
            <p style={{ margin: 0, fontWeight: 600, fontSize: "1rem" }}>{followUpCount} assignments</p>
            <p style={{ margin: "0.4rem 0 0.8rem", fontSize: "0.85rem", color: "rgb(221 214 254)" }}>
              Toggle to show records needing ownership and reminders.
            </p>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <button
                type="button"
                className="pill follow-up"
                style={{
                  background: followUpOnly ? "rgba(217, 70, 239, 0.4)" : undefined,
                  borderColor: followUpOnly ? "rgba(217, 70, 239, 0.6)" : undefined,
                  justifyContent: "space-between",
                  flex: 1
                }}
                onClick={() => onFollowUpOnlyChange(!followUpOnly)}
              >
                Follow-up only
                {followUpOnly && <CheckCircle size={16} />}
              </button>
              <button
                type="button"
                className="pill"
                style={{
                  background: "rgba(15, 23, 42, 0.7)",
                  border: "1px solid rgba(94, 234, 212, 0.45)",
                  color: "rgb(94 234 212)",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.4rem"
                }}
                onClick={onFollowUpReset}
              >
                <RefreshCw size={16} /> Reset
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
