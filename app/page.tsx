import { Dashboard } from "@/components/dashboard";
import { SopPlaybook } from "@/components/sop-playbook";
import { fetchBiosimilarNews } from "@/lib/news";
import { PHARMA_SOURCES } from "@/lib/sources";

export const revalidate = 60 * 60; // revalidate every hour

export default async function Home() {
  const biosimilarSignals = await fetchBiosimilarNews();

  return (
    <main className="container">
      <section className="card" style={{ padding: "3rem", marginBottom: "2rem" }}>
        <p className="pill" style={{ background: "rgba(14, 116, 144, 0.3)", border: "1px solid rgba(14, 116, 144, 0.5)", color: "rgb(125 211 252)" }}>
          Biosimilar News Monitor
        </p>
        <h1 style={{ marginTop: "1rem", marginBottom: "0.75rem", fontSize: "2.8rem", fontWeight: 700 }}>
          Unified surveillance across pharma press rooms
        </h1>
        <p style={{ color: "rgb(148 163 184)", lineHeight: 1.7, fontSize: "1.05rem", maxWidth: "720px" }}>
          Automatically ingest press releases and statements from leading biopharma companies, extract biosimilar
          developments, and route them into SOP-ready categories so cross-functional teams can monitor regulatory,
          commercial, and supply chain signals without missing a beat.
        </p>
      </section>

      <Dashboard items={biosimilarSignals} sources={PHARMA_SOURCES} />

      <SopPlaybook />
    </main>
  );
}
