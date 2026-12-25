export type TrafficTemplate = "college-erp" | "food-delivery" | "ecommerce" | "custom";
export interface WorkloadInput {
  name: string;
  users: number;
  traffic: number[];
  template: TrafficTemplate;
  storageGb: number;
  dataOutGb: number;
  needsOsControl: boolean;
  dataMustStayOnCampus: boolean;
  budgetMonthly?: number;
  prefersManaged?: boolean;
}
export interface CostLine {
  compute: number;
  storage: number;
  transfer: number;
  total: number;
  notes: string[];
}
export interface EstimateResult {
  recommendation: { serviceModel: string; deploymentModel: string; reasons: string[] };
  costs: Record<string, CostLine>;
  scaling: {
    hourly: { hour: number; traffic: number; required: number; active: number; fixed: number; breached: boolean }[];
    peakRequired: number;
    fixedMonthlyCost: number;
    elasticMonthlyCost: number;
    savings: number;
    wastePercent: number;
    breachHours: number[];
  };
}
