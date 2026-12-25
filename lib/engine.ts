import { CLOUD_CONFIG as C, IaasSize } from "@/config/cloud-config";
import type { WorkloadInput, EstimateResult, CostLine } from "@/types/workload";

const money = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;
const ceilInstances = (rps: number, capacity: number) =>
  Math.max(C.minimumInstances, Math.ceil(rps / (capacity * C.targetUtilization)));

function line(compute: number, storage: number, transfer: number, notes: string[] = []): CostLine {
  return { compute: money(compute), storage: money(storage), transfer: money(transfer), total: money(compute + storage + transfer), notes };
}

export function recommend(workload: WorkloadInput) {
  const reasons: string[] = [];
  let serviceModel = workload.needsOsControl ? "IaaS" : (workload.prefersManaged === false ? "IaaS" : "PaaS");
  if (workload.needsOsControl) reasons.push("OS-level control is required, so infrastructure-level access is recommended.");
  else if (serviceModel === "PaaS") reasons.push("A managed platform reduces server and operating-system administration.");
  if (Math.max(...workload.traffic) > 150 * C.targetUtilization) reasons.push("The workload has meaningful variable demand; elastic capacity is useful.");
  if (workload.dataMustStayOnCampus) {
    reasons.push("The data-residency requirement points to a Private deployment or a Hybrid design with sensitive data kept on campus.");
    return { serviceModel, deploymentModel: "Private", reasons };
  }
  const deploymentModel = workload.users > 5000 || Math.max(...workload.traffic) > 1000 ? "Hybrid" : "Public";
  reasons.push(deploymentModel === "Public"
    ? "No campus-only data restriction was supplied, so a Public cloud is the simplest cost-conscious starting point."
    : "The larger workload may benefit from a Hybrid arrangement that combines public elasticity with controlled private components.");
  return { serviceModel, deploymentModel, reasons };
}

function scaling(workload: WorkloadInput) {
  const capacity = C.rates.iaas.small.capacity;
  const hourlyRequired = workload.traffic.map(v => ceilInstances(v, capacity));
  const peakRequired = Math.max(...hourlyRequired);
  let active = C.minimumInstances;
  let pending: number | null = null;
  const hourly = workload.traffic.map((traffic, hour) => {
    if (pending !== null) { active = Math.max(active, pending); pending = null; }
    const required = hourlyRequired[hour];
    if (required > active) pending = required; // one-hour scale-up delay
    const breached = traffic > active * capacity * C.targetUtilization;
    const row = { hour, traffic, required, active, fixed: peakRequired, breached };
    if (required < active) active = Math.max(C.minimumInstances, required); // scale down immediately
    return row;
  });
  const fixedMonthlyCost = peakRequired * C.rates.iaas.small.hourly * C.hoursPerMonth;
  const elasticMonthlyCost = hourly.reduce((sum, h) => sum + h.active * C.rates.iaas.small.hourly, 0) * C.daysPerMonth;
  const savings = Math.max(0, fixedMonthlyCost - elasticMonthlyCost);
  const totalPossible = hourly.reduce((s, h) => s + h.fixed, 0);
  const used = hourly.reduce((s, h) => s + h.active, 0);
  const wastePercent = totalPossible ? Math.max(0, (totalPossible - used) / totalPossible * 100) : 0;
  return {
    hourly, peakRequired, fixedMonthlyCost: money(fixedMonthlyCost),
    elasticMonthlyCost: money(elasticMonthlyCost), savings: money(savings),
    wastePercent: money(wastePercent), breachHours: hourly.filter(h => h.breached).map(h => h.hour)
  };
}

export function estimate(workload: WorkloadInput): EstimateResult {
  const peak = Math.max(...workload.traffic);
  const storage = workload.storageGb * C.rates.storagePerGbMonth;
  const transfer = workload.dataOutGb * C.rates.dataOutPerGb;
  const costs: Record<string, CostLine> = {};
  (Object.keys(C.rates.iaas) as IaasSize[]).forEach(size => {
    const spec = C.rates.iaas[size];
    const count = ceilInstances(peak, spec.capacity);
    costs[`iaas-${size}`] = line(count * spec.hourly * C.hoursPerMonth, storage, transfer,
      [`${count} ${spec.label} instance(s) at peak`, `${spec.capacity} req/s capacity each; 70% target utilization`]);
  });
  const bestIaas = (Object.keys(C.rates.iaas) as IaasSize[])
    .map(size => ({ size, total: costs[`iaas-${size}`].total }))
    .sort((a, b) => a.total - b.total)[0];
  const reservedCompute = costs[`iaas-${bestIaas.size}`].compute * (1 - C.rates.reservedDiscount);
  costs["reserved-iaas"] = line(reservedCompute, storage, transfer,
    [`Reserved ${bestIaas.size} capacity, 40% discount`, "Charged for all 720 hours"]);
  const paasCount = ceilInstances(peak, C.rates.paas.capacity);
  costs["paas"] = line(paasCount * C.rates.paas.hourly * C.hoursPerMonth, storage, transfer,
    [`${paasCount} PaaS instance(s) at peak`, "One instance serves 150 req/s before target-utilization adjustment"]);
  costs["saas"] = line(workload.users * C.rates.saas.perUserMonthly, storage, transfer,
    [`${workload.users} users × ₹150/user/month`, "SaaS capacity is listed as unlimited in the rate card"]);
  const onPremCount = ceilInstances(peak, C.rates.onPremise.capacity);
  costs["on-premise"] = line(onPremCount * (C.rates.onPremise.serverCapex / C.rates.onPremise.amortizationMonths + C.rates.onPremise.monthlyPowerUpkeep), storage, transfer,
    [`${onPremCount} server(s); capex amortized over 36 months`, "Includes ₹3,000/month power and upkeep per server"]);
  return { recommendation: recommend(workload), costs, scaling: scaling(workload) };
}

export function makeTemplate(template: string): number[] {
  const curves: Record<string, number[]> = {
    "college-erp": [10,8,6,5,5,8,25,60,110,140,150,130,90,100,125,145,120,80,45,30,20,15,12,10],
    "food-delivery": [8,5,4,4,6,12,25,35,40,45,55,70,85,90,100,115,140,180,220,250,230,160,70,25],
    "ecommerce": [15,10,8,8,10,15,25,35,45,55,70,85,90,95,100,120,150,190,230,210,170,110,65,30]
  };
  return curves[template] ?? Array(24).fill(50);
}
