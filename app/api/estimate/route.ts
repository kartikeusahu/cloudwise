import { NextResponse } from "next/server";
import { estimate } from "@/lib/engine";
import { workloadSchema } from "@/lib/validation";
export async function POST(req:Request){
  try{
    const raw=await req.json(); const parsed=workloadSchema.safeParse(raw);
    if(!parsed.success)return NextResponse.json({error:"Invalid workload",details:parsed.error.flatten()}, {status:400});
    return NextResponse.json(estimate(parsed.data));
  }catch{return NextResponse.json({error:"Invalid JSON request"}, {status:400})}
}
