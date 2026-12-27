export type NavItem = {
  label: string;
  href: string;
  description: string;
  icon:
    | "LayoutDashboard"
    | "SlidersHorizontal"
    | "Activity"
    | "BookmarkCheck"
    | "GitCompareArrows"
    | "BookOpenCheck";
  phase: string;
};

export const NAVIGATION_ITEMS: NavItem[] = [
  {
    label: "Overview",
    href: "/",
    description: "Project foundation, architecture, and hackathon parameters",
    icon: "LayoutDashboard",
    phase: "Phase 1",
  },
  {
    label: "Workload Advisor",
    href: "/advisor",
    description: "Input form, service model recommendation, and cost breakdown",
    icon: "SlidersHorizontal",
    phase: "Phase 2",
  },
  {
    label: "Elasticity Simulator",
    href: "/simulator",
    description: "24-hour fixed peak vs. elastic auto-scaling simulation",
    icon: "Activity",
    phase: "Phase 3",
  },
  {
    label: "Saved Scenarios",
    href: "/scenarios",
    description: "PostgreSQL-backed scenarios with shareable URLs",
    icon: "BookmarkCheck",
    phase: "Phase 4",
  },
  {
    label: "Compare Scenarios",
    href: "/compare",
    description: "Side-by-side comparison of any two saved scenarios",
    icon: "GitCompareArrows",
    phase: "Phase 4",
  },
  {
    label: "How We Decide",
    href: "/methodology",
    description: "Transparent recommendation rules and pricing assumptions",
    icon: "BookOpenCheck",
    phase: "Phase 5",
  },
];
