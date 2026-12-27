import Link from "next/link";
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Clock,
  Cpu,
  Database,
  Gauge,
  Server,
  ShieldAlert,
} from "lucide-react";
import {
  CLOUDWISE_CONFIG,
  isPricingConfigured,
  type PricingModelKey,
} from "@/config/cloudwise.config";
import { NAVIGATION_ITEMS } from "@/config/navigation";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const pricingModelLabels: Record<PricingModelKey, string> = {
  iaasOnDemand: "IaaS (On-Demand)",
  iaasReserved: "IaaS (Reserved)",
  paas: "PaaS",
  saas: "SaaS",
  onPremise: "On-Premise",
};

const systemMetrics = [
  {
    label: "Simulation Window",
    value: `${CLOUDWISE_CONFIG.elasticity.simulationHours} hrs`,
    hint: "Hourly traffic curve resolution",
    icon: Clock,
  },
  {
    label: "Target Utilisation",
    value: `${Math.round(CLOUDWISE_CONFIG.elasticity.targetUtilization * 100)}%`,
    hint: "Auto-scaling threshold",
    icon: Gauge,
  },
  {
    label: "Minimum Instances",
    value: `${CLOUDWISE_CONFIG.elasticity.minInstances}`,
    hint: "Baseline active capacity",
    icon: Server,
  },
  {
    label: "Scale-Up Delay",
    value: `${CLOUDWISE_CONFIG.elasticity.scaleUpDelayHours} hr`,
    hint: "Lag before added capacity serves load",
    icon: Activity,
  },
];

const architectureLayers = [
  {
    folder: "src/app/",
    role: "Next.js App Router pages & REST API endpoints",
    status: "Shell Ready",
  },
  {
    folder: "src/components/",
    role: "Reusable UI primitives and responsive dashboard layout",
    status: "Ready",
  },
  {
    folder: "src/config/",
    role: "Central hackathon parameters & ABES pricing config",
    status: "Needs Rates",
  },
  {
    folder: "src/engine/",
    role: "Pure recommendation, cost & elasticity calculation logic",
    status: "Phase 2–3",
  },
  {
    folder: "src/validators/",
    role: "Zod input validation schemas for forms & API routes",
    status: "Phase 2",
  },
  {
    folder: "src/lib/db.ts",
    role: "Prisma ORM client singleton for Neon PostgreSQL",
    status: "Scaffolded",
  },
];

export default function HomePage() {
  const pricingReady = isPricingConfigured();
  const upcomingPages = NAVIGATION_ITEMS.filter((item) => item.href !== "/");

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-navy-900 via-navy-800 to-[#241b57] p-6 text-white shadow-sm sm:p-8">
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-purple-500/20 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-purple-300/30 bg-white/10 px-3 py-1 text-xs font-medium text-purple-100">
              <CheckCircle2 className="h-3.5 w-3.5 text-purple-300" aria-hidden="true" />
              Phase 1 Complete · Foundation &amp; Dashboard Shell
            </div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Welcome to {CLOUDWISE_CONFIG.app.name}
            </h2>
            <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
              A transparent cloud service model advisor, cost calculator, and
              24-hour elasticity simulator built for{" "}
              <span className="font-medium text-white">
                {CLOUDWISE_CONFIG.app.event}
              </span>
              . No missing pricing rules have been fabricated — add the official
              ABES rates in{" "}
              <code className="rounded bg-white/15 px-1.5 py-0.5 font-mono text-xs text-purple-100">
                src/config/cloudwise.config.ts
              </code>{" "}
              before Phase 2 calculations begin.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              href="/advisor"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 shadow-sm transition-colors hover:bg-purple-50"
            >
              Preview Roadmap
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/methodology"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/20"
            >
              How We Decide
            </Link>
          </div>
        </div>
      </section>

      {/* Confirmed System Parameters */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {systemMetrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <Card key={metric.label} className="transition-shadow hover:shadow-md">
              <CardContent className="flex items-start justify-between p-5">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                    {metric.label}
                  </p>
                  <p className="mt-2 text-2xl font-semibold tracking-tight text-navy-900">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{metric.hint}</p>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-700 ring-1 ring-purple-100">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
              </CardContent>
            </Card>
          );
        })}
      </section>

      {/* Pricing Readiness & Architecture Split */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Pricing Configuration Table */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-start justify-between gap-4">
            <div>
              <CardTitle>ABES Pricing Configuration Status</CardTitle>
              <CardDescription>
                Centralized in{" "}
                <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs text-navy-900">
                  src/config/cloudwise.config.ts
                </code>
                . All unverified rates remain intentionally unset.
              </CardDescription>
            </div>
            <Badge variant={pricingReady ? "emerald" : "amber"} className="shrink-0 gap-1">
              <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
              {pricingReady ? "Configured" : "Awaiting Official Rates"}
            </Badge>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <table className="w-full min-w-[480px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border-subtle text-xs uppercase tracking-wider text-slate-500">
                  <th className="pb-3 font-medium">Cost Model</th>
                  <th className="pb-3 font-medium">Compute</th>
                  <th className="pb-3 font-medium">Storage</th>
                  <th className="pb-3 font-medium">Transfer Out</th>
                  <th className="pb-3 font-medium text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {(Object.keys(CLOUDWISE_CONFIG.pricing) as PricingModelKey[]).map(
                  (key) => {
                    const entry = CLOUDWISE_CONFIG.pricing[key];
                    const ready =
                      entry.computeRate !== null &&
                      entry.storagePerGbMonth !== null &&
                      entry.transferOutPerGb !== null;
                    return (
                      <tr key={key} className="hover:bg-slate-50/80">
                        <td className="py-3 font-medium text-navy-900">
                          {pricingModelLabels[key]}
                        </td>
                        <td className="py-3 font-mono text-xs text-slate-500">
                          {entry.computeRate ?? "TBD"}
                        </td>
                        <td className="py-3 font-mono text-xs text-slate-500">
                          {entry.storagePerGbMonth ?? "TBD"}
                        </td>
                        <td className="py-3 font-mono text-xs text-slate-500">
                          {entry.transferOutPerGb ?? "TBD"}
                        </td>
                        <td className="py-3 text-right">
                          <Badge variant={ready ? "emerald" : "neutral"}>
                            {ready ? "Ready" : "Pending"}
                          </Badge>
                        </td>
                      </tr>
                    );
                  },
                )}
              </tbody>
            </table>
          </CardContent>
        </Card>

        {/* Clean Separation of Concerns */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Cpu className="h-4.5 w-4.5 text-purple-700" aria-hidden="true" />
              Project Structure
            </CardTitle>
            <CardDescription>
              Frontend, API, engine, validation, and DB kept cleanly separated.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {architectureLayers.map((layer) => (
              <div
                key={layer.folder}
                className="flex items-start justify-between gap-3 rounded-xl bg-slate-50/90 px-3 py-2.5 ring-1 ring-slate-200/60"
              >
                <div className="min-w-0">
                  <code className="font-mono text-xs font-semibold text-navy-900">
                    {layer.folder}
                  </code>
                  <p className="mt-0.5 text-xs text-slate-500">{layer.role}</p>
                </div>
                <Badge
                  variant={
                    layer.status === "Ready" || layer.status === "Shell Ready"
                      ? "purple"
                      : "neutral"
                  }
                  className="shrink-0 text-[10px]"
                >
                  {layer.status}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      {/* Upcoming Modules Grid */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold tracking-tight text-navy-900">
              Implementation Roadmap
            </h2>
            <p className="text-xs text-slate-500">
              Built incrementally — each phase verified before advancing.
            </p>
          </div>
          <Badge variant="navy" className="gap-1.5">
            <Database className="h-3 w-3" aria-hidden="true" />
            Neon + Prisma Ready
          </Badge>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {upcomingPages.map((item) => (
            <Link key={item.href} href={item.href} className="group block">
              <Card className="h-full transition-all group-hover:border-purple-300 group-hover:shadow-md">
                <CardContent className="flex h-full flex-col justify-between gap-4 p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="purple">{item.phase}</Badge>
                      <ArrowRight
                        className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-purple-600"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-3 text-sm font-semibold text-navy-900">
                      {item.label}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-500">
                      {item.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
