import { describe,it,expect } from "vitest";
import { estimate, makeTemplate } from "../lib/engine";
const base={name:"Test",users:100,traffic:Array(24).fill(50),template:"custom" as const,storageGb:10,dataOutGb:20,needsOsControl:false,dataMustStayOnCampus:false};
describe("CloudWise engine",()=>{
  it("uses minimum one instance for zero traffic",()=>{const r=estimate({...base,traffic:Array(24).fill(0)});expect(r.scaling.hourly.every(h=>h.required===1)).toBe(true)});
  it("includes storage and transfer in every option",()=>{const r=estimate(base);expect(r.costs["iaas-small"].storage).toBe(20);expect(r.costs["iaas-small"].transfer).toBe(100)});
  it("recommends private when campus residency is required",()=>{expect(estimate({...base,dataMustStayOnCampus:true}).recommendation.deploymentModel).toBe("Private")});
  it("creates a 24-hour template",()=>{expect(makeTemplate("college-erp")).toHaveLength(24)});
});
