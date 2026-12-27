import type { ValidatedWorkloadInput } from "@/validators/workload";

export interface WorkloadTemplate {
  id: string;
  label: string;
  category: string;
  summary: string;
  values: ValidatedWorkloadInput;
}

/**
 * Illustrative demo workload templates for quick form population.
 * These are sample input presets for hackathon demonstration — NOT official ABES benchmarks.
 */
export const WORKLOAD_TEMPLATES: WorkloadTemplate[] = [
  {
    id: "college-erp",
    label: "College ERP",
    category: "Academic",
    summary: "Daytime classes & attendance peak with campus data residency.",
    values: {
      name: "College ERP Portal",
      users: 1200,
      storageGb: 250,
      transferOutGb: 180,
      requiresOsControl: false,
      requiresCampusResidency: true,
      templateId: "college-erp",
      hourlyTraffic: [
        15, 12, 10, 10, 15, 25, 60, 140, 320, 580, 650, 620,
        540, 590, 610, 530, 390, 240, 150, 120, 95, 70, 40, 20,
      ],
    },
  },
  {
    id: "ecommerce",
    label: "E-commerce",
    category: "Retail",
    summary: "Evening browsing & flash-sale surge with higher egress.",
    values: {
      name: "Campus Merch E-commerce",
      users: 2500,
      storageGb: 400,
      transferOutGb: 950,
      requiresOsControl: false,
      requiresCampusResidency: false,
      templateId: "ecommerce",
      hourlyTraffic: [
        90, 60, 40, 30, 30, 45, 80, 150, 260, 340, 410, 480,
        520, 470, 430, 460, 540, 680, 890, 1120, 1050, 760, 380, 170,
      ],
    },
  },
  {
    id: "exam-portal",
    label: "Exam Portal",
    category: "Burst Load",
    summary: "Sharp exam-window spikes requiring OS control & residency.",
    values: {
      name: "Online Examination Portal",
      users: 1800,
      storageGb: 180,
      transferOutGb: 320,
      requiresOsControl: true,
      requiresCampusResidency: true,
      templateId: "exam-portal",
      hourlyTraffic: [
        5, 5, 5, 5, 8, 15, 35, 110, 450, 1450, 1520, 1380,
        280, 420, 1320, 1280, 980, 190, 80, 45, 30, 20, 12, 8,
      ],
    },
  },
  {
    id: "internal-saas",
    label: "SaaS Analytics",
    category: "Steady",
    summary: "Predictable office-hours usage with low operational control needs.",
    values: {
      name: "Student Feedback Analytics",
      users: 350,
      storageGb: 120,
      transferOutGb: 90,
      requiresOsControl: false,
      requiresCampusResidency: false,
      templateId: "internal-saas",
      hourlyTraffic: [
        10, 8, 8, 8, 10, 15, 25, 65, 140, 190, 210, 205,
        160, 195, 200, 185, 150, 95, 55, 35, 25, 18, 14, 12,
      ],
    },
  },
];

export const DEFAULT_WORKLOAD_TEMPLATE = WORKLOAD_TEMPLATES[0];
