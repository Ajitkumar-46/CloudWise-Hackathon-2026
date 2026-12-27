import { PhasePlaceholder } from "@/components/layout/phase-placeholder";

export default function SimulatorPage() {
  return (
    <PhasePlaceholder
      phase="Phase 3"
      title="24-Hour Elasticity Simulator"
      description="This module will simulate hourly demand against fixed peak provisioning and elastic auto-scaling using the confirmed hackathon elasticity parameters."
      plannedItems={[
        "24-hour simulation window with 70% target utilisation",
        "Minimum 1 active instance and 1-hour scale-up delay",
        "Interactive Recharts comparison of fixed peak vs. elastic capacity",
        "SLA breach hours, over-provisioning waste, and estimated savings",
      ]}
    />
  );
}
