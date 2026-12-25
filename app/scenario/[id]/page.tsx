import { prisma } from "@/lib/db";
import Link from "next/link";
export const dynamic = "force-dynamic";
export default async function ScenarioPage({params}:{params:Promise<{id:string}>}){
  const {id}=await params; let item:any=null;
  try{item=await prisma.scenario.findUnique({where:{id}})}catch{}
  if(!item)return <div className="panel p-8"><h1 className="text-2xl font-bold">Scenario unavailable</h1><p className="mt-2 text-sm muted">It may not exist, or the database is not configured.</p><Link className="mt-4 inline-block text-blue-700" href="/scenarios">Back to scenarios</Link></div>;
  const costs=item.result?.costs||{};
  return <div className="mx-auto max-w-5xl space-y-5"><div><p className="text-sm text-blue-700">Shared scenario</p><h1 className="text-3xl font-bold">{item.name}</h1><p className="text-sm muted">Created {new Date(item.createdAt).toLocaleString()}</p></div><div className="panel p-5"><h2 className="font-bold">Recommendation</h2><p className="mt-2">{item.result.recommendation?.serviceModel} · {item.result.recommendation?.deploymentModel}</p></div><div className="panel p-5"><h2 className="mb-3 font-bold">Cost breakdown</h2>{Object.entries(costs).map(([k,v]:any)=><div className="flex justify-between border-b py-2 text-sm" key={k}><span>{k}</span><b>₹{Number(v.total).toLocaleString("en-IN")}</b></div>)}</div><Link className="text-blue-700" href="/workload">Create another estimate →</Link></div>;
}
