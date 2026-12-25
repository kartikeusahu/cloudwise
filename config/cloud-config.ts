/**
 * Single source of truth for the fictional ABES Cloud rate card.
 * Change values here only; calculation modules import this configuration.
 */
export const CLOUD_CONFIG = {
  targetUtilization: 0.70,
  minimumInstances: 1,
  scaleUpDelayHours: 1,
  hoursPerDay: 24,
  daysPerMonth: 30,
  hoursPerMonth: 720,
  rates: {
    iaas: {
      small: { label: "IaaS VM Small", hourly: 4, capacity: 100, vcpu: 2, memoryGb: 4 },
      medium: { label: "IaaS VM Medium", hourly: 8, capacity: 200, vcpu: 4, memoryGb: 8 },
      large: { label: "IaaS VM Large", hourly: 16, capacity: 400, vcpu: 8, memoryGb: 16 }
    },
    reservedDiscount: 0.40,
    paas: { label: "PaaS app instance", hourly: 6, capacity: 150 },
    saas: { label: "SaaS subscription", perUserMonthly: 150 },
    onPremise: { serverCapex: 240000, amortizationMonths: 36, monthlyPowerUpkeep: 3000, capacity: 400 },
    storagePerGbMonth: 2,
    dataOutPerGb: 5
  }
} as const;

export type IaasSize = keyof typeof CLOUD_CONFIG.rates.iaas;
