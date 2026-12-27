import { WorkloadInputForm } from "@/components/advisor/workload-input-form";

export default function AdvisorPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h2 className="text-xl font-semibold tracking-tight text-navy-900">
          Configure Your Workload
        </h2>
        <p className="text-sm text-slate-500">
          Choose a template or enter custom workload parameters and a 24-hour traffic curve.
          Inputs are validated with Zod before reaching the recommendation and cost engines.
        </p>
      </div>

      <WorkloadInputForm />
    </div>
  );
}
