import { z } from "zod";
import { CLOUDWISE_CONFIG } from "@/config/cloudwise.config";

const SIMULATION_HOURS = CLOUDWISE_CONFIG.elasticity.simulationHours;

/**
 * Zod v4 validation schema for CloudWise workload inputs.
 * Shared between the Task 1 client form and the future POST /api/estimate endpoint (Task 4).
 */
export const hourlyTrafficPointSchema = z
  .number({
    error: "Enter a valid number for this hour.",
  })
  .finite({ error: "Traffic value must be a finite number." })
  .min(0, { error: "Traffic cannot be negative." })
  .max(1_000_000, { error: "Traffic value exceeds supported limit (1,000,000)." });

export const workloadSchema = z.object({
  name: z
    .string({ error: "Workload name is required." })
    .trim()
    .min(2, { error: "Workload name must be at least 2 characters." })
    .max(80, { error: "Workload name must be 80 characters or fewer." }),
  users: z
    .number({ error: "Enter a valid number of users." })
    .finite({ error: "User count must be a finite number." })
    .int({ error: "Number of users must be a whole number." })
    .min(1, { error: "At least 1 user is required." })
    .max(1_000_000, { error: "Number of users cannot exceed 1,000,000." }),
  storageGb: z
    .number({ error: "Enter a valid storage size in GB." })
    .finite({ error: "Storage must be a finite number." })
    .min(0, { error: "Storage cannot be negative." })
    .max(1_000_000, { error: "Storage cannot exceed 1,000,000 GB." }),
  transferOutGb: z
    .number({ error: "Enter a valid data transfer out value in GB." })
    .finite({ error: "Data transfer must be a finite number." })
    .min(0, { error: "Data transfer out cannot be negative." })
    .max(1_000_000, { error: "Data transfer out cannot exceed 1,000,000 GB." }),
  requiresOsControl: z.boolean({
    error: "Specify whether OS-level control is required.",
  }),
  requiresCampusResidency: z.boolean({
    error: "Specify whether campus data residency is required.",
  }),
  hourlyTraffic: z
    .array(hourlyTrafficPointSchema, {
      error: `Provide exactly ${SIMULATION_HOURS} hourly traffic values.`,
    })
    .length(SIMULATION_HOURS, {
      error: `Exactly ${SIMULATION_HOURS} hourly traffic values (00:00–23:00) are required.`,
    }),
  templateId: z.string().trim().max(40).optional(),
});

export type ValidatedWorkloadInput = z.infer<typeof workloadSchema>;

export interface WorkloadFieldErrors {
  name?: string;
  users?: string;
  storageGb?: string;
  transferOutGb?: string;
  requiresOsControl?: string;
  requiresCampusResidency?: string;
  hourlyTraffic?: string;
  hourlyTrafficByHour?: Record<number, string>;
}

/**
 * Extracts structured, user-friendly field errors from a ZodError.
 */
export function extractWorkloadFieldErrors(
  error: z.ZodError<ValidatedWorkloadInput>,
): WorkloadFieldErrors {
  const result: WorkloadFieldErrors = {};

  for (const issue of error.issues) {
    const [rootKey, index] = issue.path;

    if (rootKey === "hourlyTraffic") {
      if (typeof index === "number") {
        result.hourlyTrafficByHour ??= {};
        result.hourlyTrafficByHour[index] ??= issue.message;
      } else {
        result.hourlyTraffic ??= issue.message;
      }
      continue;
    }

    if (
      rootKey === "name" ||
      rootKey === "users" ||
      rootKey === "storageGb" ||
      rootKey === "transferOutGb" ||
      rootKey === "requiresOsControl" ||
      rootKey === "requiresCampusResidency"
    ) {
      result[rootKey] ??= issue.message;
    }
  }

  return result;
}
