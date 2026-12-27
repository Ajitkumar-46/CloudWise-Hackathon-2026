import { PhasePlaceholder } from "@/components/layout/phase-placeholder";

export default function ComparePage() {
  return (
    <PhasePlaceholder
      phase="Phase 4"
      title="Scenario Comparison"
      description="Select any two saved scenarios to compare recommended models, deployment choices, cost breakdowns, and elasticity metrics side by side."
      plannedItems={[
        "Dual scenario selector backed by PostgreSQL",
        "Side-by-side service & deployment model comparison",
        "Interactive Recharts cost and waste comparison charts",
      ]}
    />
  );
}
