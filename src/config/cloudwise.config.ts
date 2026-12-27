/**
 * CloudWise Central Configuration
 * Cloud Hackathon 2026 — Problem 2
 *
 * Single source of truth for all hackathon system parameters,
 * elasticity defaults, recommendation rules, and fictional ABES pricing.
 *
 * IMPORTANT: No missing pricing rules or unverified rates are invented here.
 * Any value marked `null` MUST be populated from the official hackathon
 * specification sheet before cost calculations are enabled in Phase 2.
 */

export type ServiceModelPricing = {
  /** Cost per compute unit-hour (or per user-hour for SaaS). TBD from official sheet. */
  computeRate: number | null;
  /** Monthly storage cost per GB. TBD from official sheet. */
  storagePerGbMonth: number | null;
  /** Data transfer out (egress) cost per GB. TBD from official sheet. */
  transferOutPerGb: number | null;
  /** Optional monthly base/fixed fee or licensing fee. TBD from official sheet. */
  fixedMonthlyFee: number | null;
  /** Optional capacity metric (e.g., users supported per instance). TBD from official sheet. */
  usersPerInstance: number | null;
  /** Optional notes citing the official ABES pricing rule. */
  notes: string;
};

export const CLOUDWISE_CONFIG = {
  app: {
    name: "CloudWise",
    tagline: "Cloud Service Model & Cost Advisor",
    event: "Cloud Hackathon 2026 · Problem 2",
    version: "0.1.0",
  },

  /**
   * Confirmed system parameters specified in the project brief.
   */
  elasticity: {
    simulationHours: 24,
    targetUtilization: 0.7, // 70%
    minInstances: 1,
    scaleUpDelayHours: 1,
  },

  /**
   * Official fictional ABES pricing table.
   * All monetary fields intentionally remain `null` until the official
   * ABES pricing sheet is provided. Do NOT fabricate values.
   */
  currency: {
    code: null as string | null, // e.g., "INR" or "USD" — TBD
    symbol: null as string | null, // e.g., "₹" or "$" — TBD
  },

  pricing: {
    iaasOnDemand: {
      computeRate: null,
      storagePerGbMonth: null,
      transferOutPerGb: null,
      fixedMonthlyFee: null,
      usersPerInstance: null,
      notes: "TODO: Add official ABES On-Demand IaaS rates.",
    },
    iaasReserved: {
      computeRate: null,
      storagePerGbMonth: null,
      transferOutPerGb: null,
      fixedMonthlyFee: null,
      usersPerInstance: null,
      notes: "TODO: Add official ABES Reserved IaaS rates / discount rules.",
    },
    paas: {
      computeRate: null,
      storagePerGbMonth: null,
      transferOutPerGb: null,
      fixedMonthlyFee: null,
      usersPerInstance: null,
      notes: "TODO: Add official ABES PaaS rates.",
    },
    saas: {
      computeRate: null,
      storagePerGbMonth: null,
      transferOutPerGb: null,
      fixedMonthlyFee: null,
      usersPerInstance: null,
      notes: "TODO: Add official ABES SaaS per-user / tier rates.",
    },
    onPremise: {
      computeRate: null,
      storagePerGbMonth: null,
      transferOutPerGb: null,
      fixedMonthlyFee: null,
      usersPerInstance: null,
      notes: "TODO: Add official ABES On-Premise capex/opex amortization rules.",
    },
  } satisfies Record<string, ServiceModelPricing>,

  /**
   * Recommendation rule thresholds.
   * Populate only from confirmed problem statement / rubric guidelines.
   */
  recommendationThresholds: {
    highTrafficBurstRatio: null as number | null,
    largeUserBaseThreshold: null as number | null,
    notes:
      "TODO: Confirm quantitative thresholds with the Cloud Hackathon 2026 Problem 2 brief.",
  },
} as const;

export type PricingModelKey = keyof typeof CLOUDWISE_CONFIG.pricing;

/**
 * Helper to check whether all required ABES pricing values have been supplied.
 */
export function isPricingConfigured(): boolean {
  return Object.values(CLOUDWISE_CONFIG.pricing).every(
    (model) =>
      model.computeRate !== null &&
      model.storagePerGbMonth !== null &&
      model.transferOutPerGb !== null,
  );
}
