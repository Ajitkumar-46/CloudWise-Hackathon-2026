"use client";

import { useMemo, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Cpu,
  HardDrive,
  Network,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  DEFAULT_WORKLOAD_TEMPLATE,
  WORKLOAD_TEMPLATES,
  type WorkloadTemplate,
} from "@/config/workload-templates";
import {
  extractWorkloadFieldErrors,
  workloadSchema,
  type ValidatedWorkloadInput,
  type WorkloadFieldErrors,
} from "@/validators/workload";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface WorkloadFormDraft {
  name: string;
  users: string;
  storageGb: string;
  transferOutGb: string;
  requiresOsControl: boolean;
  requiresCampusResidency: boolean;
  hourlyTraffic: string[];
  templateId?: string;
}

function toDraft(values: ValidatedWorkloadInput): WorkloadFormDraft {
  return {
    name: values.name,
    users: String(values.users),
    storageGb: String(values.storageGb),
    transferOutGb: String(values.transferOutGb),
    requiresOsControl: values.requiresOsControl,
    requiresCampusResidency: values.requiresCampusResidency,
    hourlyTraffic: values.hourlyTraffic.map((v) => String(v)),
    templateId: values.templateId,
  };
}

function parseNumericField(raw: string): number {
  if (raw.trim() === "") return Number.NaN;
  return Number(raw);
}

function formatHour(hour: number): string {
  return `${String(hour).padStart(2, "0")}:00`;
}

export function WorkloadInputForm() {
  const [draft, setDraft] = useState<WorkloadFormDraft>(() =>
    toDraft(DEFAULT_WORKLOAD_TEMPLATE.values),
  );
  const [errors, setErrors] = useState<WorkloadFieldErrors>({});
  const [validatedPayload, setValidatedPayload] =
    useState<ValidatedWorkloadInput | null>(null);
  const [submitAttempted, setSubmitAttempted] = useState(false);

  const chartData = useMemo(() => {
    return draft.hourlyTraffic.map((raw, hour) => {
      const parsed = Number(raw);
      return {
        hour,
        label: `${String(hour).padStart(2, "0")}`,
        fullLabel: formatHour(hour),
        traffic: Number.isFinite(parsed) && parsed >= 0 ? parsed : 0,
      };
    });
  }, [draft.hourlyTraffic]);

  const trafficStats = useMemo(() => {
    const values = chartData.map((d) => d.traffic);
    const total = values.reduce((acc, v) => acc + v, 0);
    const peak = Math.max(...values, 0);
    const peakHour = values.indexOf(peak);
    const avg = total / 24;
    const burstRatio = avg > 0 ? peak / avg : 0;
    return { total, peak, peakHour, avg, burstRatio };
  }, [chartData]);

  const errorCount = useMemo(() => {
    let count = 0;
    if (errors.name) count += 1;
    if (errors.users) count += 1;
    if (errors.storageGb) count += 1;
    if (errors.transferOutGb) count += 1;
    if (errors.requiresOsControl) count += 1;
    if (errors.requiresCampusResidency) count += 1;
    if (errors.hourlyTraffic) count += 1;
    if (errors.hourlyTrafficByHour) {
      count += Object.keys(errors.hourlyTrafficByHour).length;
    }
    return count;
  }, [errors]);

  function applyTemplate(template: WorkloadTemplate) {
    setDraft(toDraft(template.values));
    setErrors({});
    setValidatedPayload(null);
    setSubmitAttempted(false);
  }

  function handleFieldChange<K extends keyof WorkloadFormDraft>(
    key: K,
    value: WorkloadFormDraft[K],
  ) {
    setDraft((prev) => ({ ...prev, [key]: value, templateId: undefined }));
    setValidatedPayload(null);
    if (key in errors) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key as keyof WorkloadFieldErrors];
        return next;
      });
    }
  }

  function handleHourChange(hour: number, value: string) {
    setDraft((prev) => {
      const nextTraffic = [...prev.hourlyTraffic];
      nextTraffic[hour] = value;
      return { ...prev, hourlyTraffic: nextTraffic, templateId: undefined };
    });
    setValidatedPayload(null);
    if (errors.hourlyTrafficByHour?.[hour]) {
      setErrors((prev) => {
        const nextByHour = { ...prev.hourlyTrafficByHour };
        delete nextByHour[hour];
        return {
          ...prev,
          hourlyTrafficByHour:
            Object.keys(nextByHour).length > 0 ? nextByHour : undefined,
        };
      });
    }
  }

  function fillTrafficPattern(pattern: "flat" | "daytime" | "clear") {
    const baseline = Math.max(10, Math.round((parseNumericField(draft.users) || 100) * 0.25));
    const next = Array.from({ length: 24 }, (_, hour) => {
      if (pattern === "clear") return "0";
      if (pattern === "flat") return String(baseline);
      // Daytime academic/business bell curve
      const distance = Math.abs(hour - 13);
      const factor = Math.max(0.1, 1 - distance * 0.09);
      return String(Math.round(baseline * 2 * factor));
    });

    setDraft((prev) => ({ ...prev, hourlyTraffic: next, templateId: undefined }));
    setValidatedPayload(null);
    setErrors((prev) => ({
      ...prev,
      hourlyTraffic: undefined,
      hourlyTrafficByHour: undefined,
    }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitAttempted(true);

    const candidate = {
      name: draft.name,
      users: parseNumericField(draft.users),
      storageGb: parseNumericField(draft.storageGb),
      transferOutGb: parseNumericField(draft.transferOutGb),
      requiresOsControl: draft.requiresOsControl,
      requiresCampusResidency: draft.requiresCampusResidency,
      hourlyTraffic: draft.hourlyTraffic.map(parseNumericField),
      templateId: draft.templateId,
    };

    const parsed = workloadSchema.safeParse(candidate);
    if (!parsed.success) {
      setErrors(extractWorkloadFieldErrors(parsed.error));
      setValidatedPayload(null);
      return;
    }

    setErrors({});
    setValidatedPayload(parsed.data);
  }

  function handleReset() {
    applyTemplate(DEFAULT_WORKLOAD_TEMPLATE);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {/* Intro & Template Selector */}
      <Card>
        <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-4.5 w-4.5 text-purple-600" aria-hidden="true" />
              Workload Templates
            </CardTitle>
            <CardDescription>
              Load an illustrative preset to pre-fill parameters, then customize any field.
            </CardDescription>
          </div>
          <Badge variant="purple" className="w-fit">
            Task 1 · Input &amp; Validation
          </Badge>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {WORKLOAD_TEMPLATES.map((template) => {
              const selected = draft.templateId === template.id;
              return (
                <button
                  key={template.id}
                  type="button"
                  onClick={() => applyTemplate(template)}
                  aria-pressed={selected}
                  className={cn(
                    "flex flex-col items-start rounded-xl border p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500",
                    selected
                      ? "border-purple-500 bg-purple-50/60 ring-1 ring-purple-500/30"
                      : "border-border-subtle bg-white hover:border-purple-300 hover:bg-slate-50/70",
                  )}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-navy-900">
                      {template.label}
                    </span>
                    <Badge variant={selected ? "purple" : "neutral"} className="text-[10px]">
                      {template.category}
                    </Badge>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                    {template.summary}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] font-medium text-slate-600">
                    <span className="rounded bg-slate-100 px-1.5 py-0.5">
                      {template.values.users.toLocaleString()} users
                    </span>
                    <span className="rounded bg-slate-100 px-1.5 py-0.5">
                      {template.values.storageGb} GB
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Validation Error Banner */}
      {submitAttempted && errorCount > 0 && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4.5 w-4.5 shrink-0 text-red-600" aria-hidden="true" />
          <div>
            <p className="font-semibold">
              Please fix {errorCount} validation {errorCount === 1 ? "issue" : "issues"} before continuing.
            </p>
            <p className="mt-0.5 text-xs text-red-700">
              Highlighted fields below show the exact Zod validation errors.
            </p>
          </div>
        </div>
      )}

      {/* Core Parameters & Governance Toggles */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Core Workload Parameters</CardTitle>
            <CardDescription>
              Describe scale, persistent storage, and outbound data transfer requirements.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {/* Workload Name */}
            <div className="sm:col-span-2">
              <label
                htmlFor="workload-name"
                className="block text-sm font-medium text-navy-900"
              >
                Workload Name
              </label>
              <input
                id="workload-name"
                name="name"
                type="text"
                value={draft.name}
                onChange={(e) => handleFieldChange("name", e.target.value)}
                placeholder="e.g., College ERP Portal"
                aria-invalid={Boolean(errors.name)}
                className={cn(
                  "mt-1.5 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-navy-900 shadow-xs outline-none transition-colors placeholder:text-slate-400 focus:ring-2",
                  errors.name
                    ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                    : "border-border-subtle focus:border-purple-500 focus:ring-purple-200",
                )}
              />
              {errors.name && (
                <p className="mt-1.5 text-xs font-medium text-red-600">{errors.name}</p>
              )}
            </div>

            {/* Number of Users */}
            <div>
              <label
                htmlFor="workload-users"
                className="flex items-center gap-1.5 text-sm font-medium text-navy-900"
              >
                <Users className="h-4 w-4 text-purple-600" aria-hidden="true" />
                Number of Users
              </label>
              <input
                id="workload-users"
                name="users"
                type="number"
                min={1}
                step={1}
                inputMode="numeric"
                value={draft.users}
                onChange={(e) => handleFieldChange("users", e.target.value)}
                aria-invalid={Boolean(errors.users)}
                className={cn(
                  "mt-1.5 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-navy-900 shadow-xs outline-none transition-colors focus:ring-2",
                  errors.users
                    ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                    : "border-border-subtle focus:border-purple-500 focus:ring-purple-200",
                )}
              />
              <p className="mt-1 text-xs text-slate-500">Total active/licensed users (whole number).</p>
              {errors.users && (
                <p className="mt-1 text-xs font-medium text-red-600">{errors.users}</p>
              )}
            </div>

            {/* Storage GB */}
            <div>
              <label
                htmlFor="workload-storage"
                className="flex items-center gap-1.5 text-sm font-medium text-navy-900"
              >
                <HardDrive className="h-4 w-4 text-purple-600" aria-hidden="true" />
                Storage Required (GB)
              </label>
              <input
                id="workload-storage"
                name="storageGb"
                type="number"
                min={0}
                step="any"
                inputMode="decimal"
                value={draft.storageGb}
                onChange={(e) => handleFieldChange("storageGb", e.target.value)}
                aria-invalid={Boolean(errors.storageGb)}
                className={cn(
                  "mt-1.5 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-navy-900 shadow-xs outline-none transition-colors focus:ring-2",
                  errors.storageGb
                    ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                    : "border-border-subtle focus:border-purple-500 focus:ring-purple-200",
                )}
              />
              <p className="mt-1 text-xs text-slate-500">Monthly persistent storage capacity.</p>
              {errors.storageGb && (
                <p className="mt-1 text-xs font-medium text-red-600">{errors.storageGb}</p>
              )}
            </div>

            {/* Data Transfer Out GB */}
            <div className="sm:col-span-2">
              <label
                htmlFor="workload-transfer"
                className="flex items-center gap-1.5 text-sm font-medium text-navy-900"
              >
                <Network className="h-4 w-4 text-purple-600" aria-hidden="true" />
                Data Transfer Out (GB / month)
              </label>
              <input
                id="workload-transfer"
                name="transferOutGb"
                type="number"
                min={0}
                step="any"
                inputMode="decimal"
                value={draft.transferOutGb}
                onChange={(e) => handleFieldChange("transferOutGb", e.target.value)}
                aria-invalid={Boolean(errors.transferOutGb)}
                className={cn(
                  "mt-1.5 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-navy-900 shadow-xs outline-none transition-colors focus:ring-2 sm:max-w-xs",
                  errors.transferOutGb
                    ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                    : "border-border-subtle focus:border-purple-500 focus:ring-purple-200",
                )}
              />
              <p className="mt-1 text-xs text-slate-500">
                Estimated outbound network egress per month.
              </p>
              {errors.transferOutGb && (
                <p className="mt-1 text-xs font-medium text-red-600">
                  {errors.transferOutGb}
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Control & Residency Requirements */}
        <Card>
          <CardHeader>
            <CardTitle>Control &amp; Residency</CardTitle>
            <CardDescription>
              Key constraints used by the Task 2 recommendation rules.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* OS-level control */}
            <fieldset className="rounded-xl border border-border-subtle bg-slate-50/70 p-4">
              <legend className="sr-only">OS-level control required</legend>
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-navy-900 ring-1 ring-border-subtle">
                  <Cpu className="h-4 w-4 text-purple-600" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-navy-900">
                    OS-level control required?
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Need root access, custom kernels, or custom OS packages.
                  </p>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {[
                  { label: "Yes", value: true },
                  { label: "No", value: false },
                ].map((opt) => {
                  const active = draft.requiresOsControl === opt.value;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      aria-pressed={active}
                      onClick={() => handleFieldChange("requiresOsControl", opt.value)}
                      className={cn(
                        "rounded-lg border px-3 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500",
                        active
                          ? "border-navy-900 bg-navy-900 text-white"
                          : "border-border-subtle bg-white text-slate-700 hover:bg-slate-100",
                      )}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Campus data residency */}
            <fieldset className="rounded-xl border border-border-subtle bg-slate-50/70 p-4">
              <legend className="sr-only">Campus data residency required</legend>
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-navy-900 ring-1 ring-border-subtle">
                  <ShieldCheck className="h-4 w-4 text-purple-600" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-navy-900">
                    Campus data residency required?
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Must sensitive data remain on campus infrastructure?
                  </p>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {[
                  { label: "Yes", value: true },
                  { label: "No", value: false },
                ].map((opt) => {
                  const active = draft.requiresCampusResidency === opt.value;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      aria-pressed={active}
                      onClick={() =>
                        handleFieldChange("requiresCampusResidency", opt.value)
                      }
                      className={cn(
                        "rounded-lg border px-3 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500",
                        active
                          ? "border-navy-900 bg-navy-900 text-white"
                          : "border-border-subtle bg-white text-slate-700 hover:bg-slate-100",
                      )}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </CardContent>
        </Card>
      </div>

      {/* 24-Hour Traffic Curve */}
      <Card>
        <CardHeader className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <CardTitle>24-Hour Traffic Curve</CardTitle>
            <CardDescription>
              Enter 24 non-negative hourly load values (00:00 to 23:00). The chart updates live.
            </CardDescription>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => fillTrafficPattern("daytime")}
            >
              Daytime Curve
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => fillTrafficPattern("flat")}
            >
              Flat Load
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => fillTrafficPattern("clear")}
            >
              Clear to 0
            </Button>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Quick stats */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl bg-slate-50 px-3.5 py-2.5 ring-1 ring-slate-200/70">
              <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                Peak Load
              </p>
              <p className="mt-1 text-lg font-semibold text-navy-900">
                {trafficStats.peak.toLocaleString()}
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 px-3.5 py-2.5 ring-1 ring-slate-200/70">
              <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                Peak Hour
              </p>
              <p className="mt-1 text-lg font-semibold text-navy-900">
                {formatHour(trafficStats.peakHour)}
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 px-3.5 py-2.5 ring-1 ring-slate-200/70">
              <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                Avg / Hour
              </p>
              <p className="mt-1 text-lg font-semibold text-navy-900">
                {trafficStats.avg.toFixed(1)}
              </p>
            </div>
            <div className="rounded-xl bg-purple-50/70 px-3.5 py-2.5 ring-1 ring-purple-200/70">
              <p className="text-[11px] font-medium uppercase tracking-wider text-purple-700">
                Peak / Avg Ratio
              </p>
              <p className="mt-1 text-lg font-semibold text-navy-900">
                {trafficStats.burstRatio.toFixed(2)}x
              </p>
            </div>
          </div>

          {/* Interactive Chart Preview */}
          <div className="h-64 w-full rounded-2xl border border-border-subtle bg-slate-50/40 p-3 sm:p-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={chartData}
                margin={{ top: 8, right: 12, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="trafficFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6d28d9" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#0f1b3d" stopOpacity={0.03} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e4e7f2" />
                <XAxis
                  dataKey="label"
                  tick={{ fontSize: 11, fill: "#64748b" }}
                  tickLine={false}
                  axisLine={{ stroke: "#e4e7f2" }}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: "#64748b" }}
                  tickLine={false}
                  axisLine={false}
                  width={42}
                />
                <Tooltip
                  formatter={(value) => [String(value), "Traffic"]}
                  labelFormatter={(label) => `Hour ${String(label)}:00`}
                  contentStyle={{
                    borderRadius: "12px",
                    borderColor: "#e4e7f2",
                    boxShadow: "0 4px 12px rgba(15, 27, 61, 0.08)",
                    fontSize: "12px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="traffic"
                  stroke="#6d28d9"
                  strokeWidth={2.5}
                  fill="url(#trafficFill)"
                  activeDot={{ r: 5, fill: "#0f1b3d", stroke: "#ffffff", strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {errors.hourlyTraffic && (
            <p className="text-xs font-medium text-red-600">{errors.hourlyTraffic}</p>
          )}

          {/* 24 Hourly Inputs */}
          <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
            {draft.hourlyTraffic.map((value, hour) => {
              const hourError = errors.hourlyTrafficByHour?.[hour];
              return (
                <div key={hour}>
                  <label
                    htmlFor={`hour-${hour}`}
                    className="block font-mono text-[11px] font-medium text-slate-500"
                  >
                    {formatHour(hour)}
                  </label>
                  <input
                    id={`hour-${hour}`}
                    type="number"
                    min={0}
                    step="any"
                    inputMode="decimal"
                    value={value}
                    onChange={(e) => handleHourChange(hour, e.target.value)}
                    aria-invalid={Boolean(hourError)}
                    className={cn(
                      "mt-1 w-full rounded-lg border bg-white px-2 py-1.5 text-center font-mono text-xs text-navy-900 outline-none transition-colors focus:ring-2",
                      hourError
                        ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                        : "border-border-subtle focus:border-purple-500 focus:ring-purple-200",
                    )}
                  />
                  {hourError && (
                    <p className="mt-0.5 text-[10px] font-medium text-red-600">
                      {hourError}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border-subtle bg-white p-4 shadow-[0_1px_2px_rgba(15,27,61,0.04)]">
        <p className="text-xs text-slate-500">
          Validates all fields with Zod. Recommendation &amp; cost calculation connect in Tasks 2–4.
        </p>
        <div className="flex flex-wrap gap-2.5">
          <Button variant="outline" onClick={handleReset}>
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reset Preset
          </Button>
          <Button type="submit" variant="primary">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            Validate Workload
          </Button>
        </div>
      </div>

      {/* Validated Payload Preview (Task 1 Output) */}
      {validatedPayload && (
        <Card className="border-emerald-200 bg-emerald-50/40">
          <CardHeader className="flex flex-row items-start justify-between gap-4">
            <div className="flex items-start gap-2.5">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
                aria-hidden="true"
              />
              <div>
                <CardTitle className="text-emerald-950">
                  Workload Input Validated
                </CardTitle>
                <CardDescription className="text-emerald-800/80">
                  Ready to pass directly into Task 2 (Recommendation Engine), Task 3 (Cost Calculator), and Task 4 (`POST /api/estimate`).
                </CardDescription>
              </div>
            </div>
            <Badge variant="emerald" className="shrink-0">
              Zod Passed
            </Badge>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
              <div className="rounded-xl bg-white p-3 ring-1 ring-emerald-200/70">
                <p className="text-[10px] font-medium uppercase text-slate-500">Users</p>
                <p className="mt-0.5 text-sm font-semibold text-navy-900">
                  {validatedPayload.users.toLocaleString()}
                </p>
              </div>
              <div className="rounded-xl bg-white p-3 ring-1 ring-emerald-200/70">
                <p className="text-[10px] font-medium uppercase text-slate-500">Storage</p>
                <p className="mt-0.5 text-sm font-semibold text-navy-900">
                  {validatedPayload.storageGb} GB
                </p>
              </div>
              <div className="rounded-xl bg-white p-3 ring-1 ring-emerald-200/70">
                <p className="text-[10px] font-medium uppercase text-slate-500">Transfer Out</p>
                <p className="mt-0.5 text-sm font-semibold text-navy-900">
                  {validatedPayload.transferOutGb} GB
                </p>
              </div>
              <div className="rounded-xl bg-white p-3 ring-1 ring-emerald-200/70">
                <p className="text-[10px] font-medium uppercase text-slate-500">OS Control</p>
                <p className="mt-0.5 text-sm font-semibold text-navy-900">
                  {validatedPayload.requiresOsControl ? "Yes" : "No"}
                </p>
              </div>
              <div className="rounded-xl bg-white p-3 ring-1 ring-emerald-200/70">
                <p className="text-[10px] font-medium uppercase text-slate-500">Residency</p>
                <p className="mt-0.5 text-sm font-semibold text-navy-900">
                  {validatedPayload.requiresCampusResidency ? "Yes" : "No"}
                </p>
              </div>
            </div>

            <pre className="max-h-56 overflow-auto rounded-xl bg-navy-950 p-4 font-mono text-xs text-slate-100">
              {JSON.stringify(validatedPayload, null, 2)}
            </pre>
          </CardContent>
        </Card>
      )}
    </form>
  );
}
