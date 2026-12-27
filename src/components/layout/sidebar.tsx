"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  BookmarkCheck,
  BookOpenCheck,
  Cloud,
  GitCompareArrows,
  LayoutDashboard,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { CLOUDWISE_CONFIG } from "@/config/cloudwise.config";
import { NAVIGATION_ITEMS, type NavItem } from "@/config/navigation";
import { cn } from "@/lib/utils";

const iconMap: Record<NavItem["icon"], React.ComponentType<{ className?: string }>> = {
  LayoutDashboard,
  SlidersHorizontal,
  Activity,
  BookmarkCheck,
  GitCompareArrows,
  BookOpenCheck,
};

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-navy-950/50 backdrop-blur-[1px] lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-navy-900 text-white transition-transform duration-200 ease-out lg:static lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
        aria-label="Primary navigation"
      >
        {/* Brand Header */}
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
          <Link
            href="/"
            className="flex items-center gap-3 focus:outline-none"
            onClick={onClose}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 shadow-sm shadow-purple-900/40">
              <Cloud className="h-5 w-5 text-white" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <div className="text-sm font-semibold tracking-tight text-white">
                {CLOUDWISE_CONFIG.app.name}
              </div>
              <div className="truncate text-[11px] text-slate-300">
                Cloud Hackathon 2026
              </div>
            </div>
          </Link>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white lg:hidden"
            aria-label="Close navigation menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5">
          <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Workspace
          </p>

          {NAVIGATION_ITEMS.map((item) => {
            const Icon = iconMap[item.icon];
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "group flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-white/12 text-white ring-1 ring-purple-400/30"
                    : "text-slate-300 hover:bg-white/6 hover:text-white",
                )}
              >
                <span className="flex items-center gap-3">
                  <Icon
                    className={cn(
                      "h-4.5 w-4.5 shrink-0 transition-colors",
                      isActive
                        ? "text-purple-300"
                        : "text-slate-400 group-hover:text-purple-200",
                    )}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </span>
                <span
                  className={cn(
                    "rounded-md px-1.5 py-0.5 text-[10px] font-medium",
                    isActive
                      ? "bg-purple-500/25 text-purple-200"
                      : "bg-white/5 text-slate-400 group-hover:text-slate-200",
                  )}
                >
                  {item.phase.replace("Phase ", "P")}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Bottom Environment Summary */}
        <div className="border-t border-white/10 p-4">
          <div className="rounded-xl border border-white/10 bg-navy-950/60 p-3.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-200">
                Problem 2 Advisor
              </span>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-purple-300">
                <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
                Foundation
              </span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
              Free-tier stack: Next.js, Prisma, Neon PostgreSQL, Recharts &amp; Vercel.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
