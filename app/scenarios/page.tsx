import Link from "next/link";
import { prisma } from "@/lib/db";
export const dynamic = "force-dynamic";
export default async function ScenariosPage(){
  let rows:any[]=[]; let unavailable=false;
  try{rows=await prisma.scenario.findMany({orderBy:{createdAt:"desc"},take:50,select:{id:true,name:true,createdAt:true}})}catch{unavailable=true}
  return <div className="mx-auto max-w-5xl space-y-6"><div><h1 className="text-3xl font-bold text-[#102b4e]">Saved scenarios</h1><p className="mt-2 muted">Saved estimates and shareable scenario links.</p></div>{unavailable?<div className="panel p-5 text-sm">Database is not configured yet. Add DATABASE_URL to your environment, then run <code>npx prisma db push</code>.</div>:rows.length===0?<div className="panel p-8 text-center"><p className="font-semibold">No saved scenarios yet</p><Link className="mt-3 inline-block text-blue-700" href="/workload">Create your first estimate →</Link></div>:<div className="panel divide-y">{rows.map(r=><div key={r.id} className="flex flex-wrap items-center justify-between gap-3 p-4"><div><b>{r.name}</b><p className="text-xs muted">{new Date(r.createdAt).toLocaleString()}</p></div><Link className="text-sm font-semibold text-blue-700" href={`/scenario/${r.id}`}>Open scenario →</Link></div>)}</div>}</div>
}
