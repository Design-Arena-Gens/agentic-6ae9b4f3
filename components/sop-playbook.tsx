import type { SopCategory } from "@/lib/types";

const SOP_DESCRIPTIONS: Record<SopCategory, { summary: string; checklist: string[] }> = {
  "Regulatory & Approval": {
    summary: "Monitor regulatory milestones and ensure internal dossiers and labeling are ready for fast updates.",
    checklist: [
      "Validate jurisdictional scope and approval stage",
      "Update regulatory tracker and notify quality/compliance leads",
      "Assess need for label change or safety communication"
    ]
  },
  "Market Launch & Commercial": {
    summary: "Coordinate cross-functional teams for launch readiness, pricing, and market access.",
    checklist: [
      "Confirm launch timeline with commercial leads",
      "Check payer and tender requirements for impacted territories",
      "Communicate positioning with marketing and field teams"
    ]
  },
  "Clinical & Evidence": {
    summary: "Evaluate new comparative evidence and integrate findings into evidence dossiers.",
    checklist: [
      "Review headline clinical outcomes and endpoints",
      "Align with medical affairs and update response documents",
      "Escalate safety signals to pharmacovigilance immediately"
    ]
  },
  "Manufacturing & Supply": {
    summary: "Track supply signals that could affect inventory, forecasts, or tech transfers.",
    checklist: [
      "Validate manufacturing site status and capacity",
      "Update supply chain risk register and mitigation plan",
      "Alert logistics teams to adjust deployment if needed"
    ]
  },
  "Strategy & Partnerships": {
    summary: "Capture strategic moves that may require alliance governance or business development actions.",
    checklist: [
      "Identify involved partners and contractual obligations",
      "Evaluate competitive positioning impact",
      "Coordinate with legal/BD on licensing or territorial changes"
    ]
  },
  "Follow-up Required": {
    summary: "Flag items requiring active follow-up or additional clarification from source teams.",
    checklist: [
      "Assign owner and due date in action tracker",
      "Request missing details (timelines, geographies, product codes)",
      "Confirm completion and archive evidence"
    ]
  }
};

export function SopPlaybook() {
  return (
    <section className="card" style={{ padding: "2.5rem" }}>
      <header style={{ marginBottom: "1.75rem" }}>
        <p className="pill follow-up">SOP Framework</p>
        <h2 style={{ fontSize: "1.9rem", margin: "0.35rem 0", fontWeight: 700 }}>Operational Playbook</h2>
        <p style={{ color: "rgb(148 163 184)", lineHeight: 1.6 }}>
          Use these control points to standardize how biosimilar developments are captured, triaged, and actioned
          across regulatory, medical, commercial, and manufacturing teams.
        </p>
      </header>
      <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
        {Object.entries(SOP_DESCRIPTIONS).map(([category, details]) => (
          <article key={category} className="card" style={{ padding: "1.5rem", background: "rgba(15, 23, 42, 0.65)" }}>
            <h3 style={{ fontSize: "1.2rem", margin: 0, fontWeight: 600 }}>{category}</h3>
            <p style={{ color: "rgb(165 180 200)", fontSize: "0.9rem", lineHeight: 1.55, margin: "0.75rem 0" }}>
              {details.summary}
            </p>
            <ul style={{ padding: 0, margin: 0, listStyle: "none", display: "grid", gap: "0.5rem" }}>
              {details.checklist.map((item) => (
                <li
                  key={item}
                  style={{
                    background: "rgba(148, 163, 184, 0.08)",
                    borderRadius: "12px",
                    padding: "0.65rem 0.75rem",
                    fontSize: "0.85rem",
                    color: "rgb(203 213 225)"
                  }}
                >
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
