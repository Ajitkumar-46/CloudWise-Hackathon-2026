"use client";

import { usePathname } from "next/navigation";
import { Menu, Sparkles } from "lucide-react";
import { CLOUDWISE_CONFIG } from "@/config/cloudwise.config";
import { NAVIGATION_ITEMS } from "@/config/navigation";
import { Badge } from "@/components/ui/badge";

interface TopHeaderProps {
  onOpenSidebar: () => void;
}

export function TopHeader({ onOpenSidebar }: TopHeaderProps) {
  const pathname = usePathname();
  const current =
    NAVIGATION_ITEMS.find((item) =>
      item.href === "/" ? pathname === "/" : pathname.startsWith(item.href),
    ) ?? NAVIGATION_ITEMS[0];

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between border-b border-border-subtle bg-white/90 px-4 backdrop-blur sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenSidebar}
          className="rounded-lg border border-border-subtle p-2 text-navy-900 hover:bg-slate-50 lg:hidden"
          aria-label="Open navigation menu"
        >
          <Menu className="h-4.5 w-4.5" />
        </button>

        <div className="min-w-0">
          <h1 className="truncate text-base font-semibold tracking-tight text-navy-900 sm:text-lg">
            {current.label}
          </h1>
          <p className="hidden truncate text-xs text-slate-500 sm:block">
            {current.description}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2.5">
        <Badge variant="purple" className="hidden gap-1.5 sm:inline-flex">
          <Sparkles className="h-3 w-3" aria-hidden="true" />
          {CLOUDWISE_CONFIG.app.event}
        </Badge>
        <Badge variant="navy">{current.phase}</Badge>
      </div>
    </header>
  );
}
