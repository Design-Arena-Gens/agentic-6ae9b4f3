import { Activity, BellRing, Database, Radar } from "lucide-react";

interface SummaryMetricsProps {
  totalItems: number;
  filteredItems: number;
  followUpCount: number;
  sources: number;
}

export function SummaryMetrics({ totalItems, filteredItems, followUpCount, sources }: SummaryMetricsProps) {
  return (
    <section className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))" }}>
      <MetricCard
        icon={<Radar size={24} color="rgb(96 165 250)" />}
        label="Signals captured"
        value={totalItems}
        description="Total biosimilar touchpoints within lookback window"
      />
      <MetricCard
        icon={<Activity size={24} color="rgb(94 234 212)" />}
        label="Active focus"
        value={filteredItems}
        description="Updates matching current SOP filters"
      />
      <MetricCard
        icon={<BellRing size={24} color="rgb(216 180 254)" />}
        label="Follow-ups"
        value={followUpCount}
        description="Pinned items awaiting owner or action"
      />
      <MetricCard
        icon={<Database size={24} color="rgb(248 113 113)" />}
        label="Source coverage"
        value={sources}
        description="Major pharma press rooms monitored"
      />
    </section>
  );
}

interface MetricCardProps {
  icon: React.ReactNode;
  label: string;
  value: number;
  description: string;
}

function MetricCard({ icon, label, value, description }: MetricCardProps) {
  return (
    <article
      className="card"
      style={{
        padding: "1.4rem",
        display: "grid",
        gap: "0.6rem",
        alignItems: "flex-start",
        background: "rgba(15, 23, 42, 0.75)"
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "0.7rem" }}>
        <div
          style={{
            background: "rgba(59, 130, 246, 0.18)",
            borderRadius: "12px",
            padding: "0.55rem",
            border: "1px solid rgba(59, 130, 246, 0.35)"
          }}
        >
          {icon}
        </div>
        <span style={{ color: "rgb(148 163 184)", fontSize: "0.9rem", letterSpacing: "0.04em", textTransform: "uppercase" }}>
          {label}
        </span>
      </div>
      <strong style={{ fontSize: "2.2rem", fontWeight: 700 }}>{value}</strong>
      <p style={{ margin: 0, color: "rgb(148 163 184)", fontSize: "0.85rem", lineHeight: 1.4 }}>{description}</p>
    </article>
  );
}
