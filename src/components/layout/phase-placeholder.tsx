import Link from "next/link";
import { ArrowLeft, Layers3 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

interface PhasePlaceholderProps {
  phase: string;
  title: string;
  description: string;
  plannedItems: string[];
}

export function PhasePlaceholder({
  phase,
  title,
  description,
  plannedItems,
}: PhasePlaceholderProps) {
  return (
    <Card className="mx-auto max-w-2xl border-dashed border-slate-300">
      <CardContent className="flex flex-col items-start gap-5 p-8">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-purple-700 ring-1 ring-purple-200">
            <Layers3 className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <Badge variant="purple">{phase} · Not Started Yet</Badge>
            <h2 className="mt-1 text-xl font-semibold tracking-tight text-navy-900">
              {title}
            </h2>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-slate-600">{description}</p>

        <div className="w-full rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200/70">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Planned Scope
          </p>
          <ul className="mt-2.5 space-y-2 text-sm text-slate-700">
            {plannedItems.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-navy-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Overview
        </Link>
      </CardContent>
    </Card>
  );
}
