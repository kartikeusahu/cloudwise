import { z } from "zod";

export const workloadSchema = z.object({
  name: z.string().trim().min(1).max(80),
  users: z.number().int().min(1).max(1000000),
  traffic: z.array(z.number().min(0).max(10000000)).length(24),
  template: z.enum(["college-erp", "food-delivery", "ecommerce", "custom"]),
  storageGb: z.number().min(0).max(1000000),
  dataOutGb: z.number().min(0).max(1000000),
  needsOsControl: z.boolean(),
  dataMustStayOnCampus: z.boolean(),
  budgetMonthly: z.number().positive().optional(),
  prefersManaged: z.boolean().optional()
});
export type ValidWorkload = z.infer<typeof workloadSchema>;
