/**
 * Shared domain types for CloudWise.
 * Kept independent of UI components and database models.
 */

export type ServiceModel = "IaaS" | "PaaS" | "SaaS";

export type DeploymentModel = "Public" | "Private" | "Hybrid" | "Community";

export type CostOptionKey =
  | "iaasOnDemand"
  | "iaasReserved"
  | "paas"
  | "saas"
  | "onPremise";

export interface WorkloadInput {
  name?: string;
  users: number;
  /** 24 hourly traffic points (hour 0 through hour 23). */
  hourlyTraffic: number[];
  storageGb: number;
  transferOutGb: number;
  requiresOsControl: boolean;
  requiresCampusResidency: boolean;
  templateId?: string;
}

export interface CostBreakdown {
  model: CostOptionKey;
  label: string;
  computeCost: number;
  storageCost: number;
  transferCost: number;
  totalCost: number;
}

export interface RecommendationResult {
  serviceModel: ServiceModel;
  serviceModelReason: string;
  deploymentModel: DeploymentModel;
  deploymentModelReason: string;
  keyFactors: string[];
}

export interface ElasticityHourPoint {
  hour: number;
  demand: number;
  fixedInstances: number;
  elasticInstances: number;
  utilization: number;
  slaBreach: boolean;
}

export interface ElasticitySimulationResult {
  points: ElasticityHourPoint[];
  slaBreachHours: number;
  overProvisioningWasteHours: number;
  estimatedSavingsPercent: number | null;
}
