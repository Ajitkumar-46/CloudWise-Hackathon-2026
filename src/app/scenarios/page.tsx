import { PhasePlaceholder } from "@/components/layout/phase-placeholder";

export default function ScenariosPage() {
  return (
    <PhasePlaceholder
      phase="Phase 4"
      title="Saved Scenarios"
      description="Persist workload configurations and computed recommendations in Neon PostgreSQL via Prisma ORM, with shareable scenario URLs for hackathon demos."
      plannedItems={[
        "Save workloads and calculation outputs to PostgreSQL",
        "List, inspect, and manage saved scenarios",
        "Generate shareable read-only scenario URLs",
      ]}
    />
  );
}
