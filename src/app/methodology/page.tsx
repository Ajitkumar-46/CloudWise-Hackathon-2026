import { PhasePlaceholder } from "@/components/layout/phase-placeholder";

export default function MethodologyPage() {
  return (
    <PhasePlaceholder
      phase="Phase 5"
      title="How We Decide"
      description="Full transparency page documenting every recommendation rule, elasticity equation, official ABES pricing assumption, and system limitation."
      plannedItems={[
        "Complete IaaS / PaaS / SaaS decision rules",
        "Public / Private / Hybrid / Community deployment matrix",
        "Cost formulas referencing the single configuration file",
        "API documentation for POST /api/estimate and GET /health",
      ]}
    />
  );
}
