import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { workloadSchema } from "@/lib/validation";
export async function GET(){
  try{const items=await prisma.scenario.findMany({orderBy:{createdAt:"desc"},take:50,select:{id:true,name:true,createdAt:true}});return NextResponse.json(items)}
  catch{return NextResponse.json({error:"Database unavailable. Configure DATABASE_URL and run prisma db push."},{status:503})}
}
export async function POST(req:Request){
  try{
    const body=await req.json();const parsed=workloadSchema.safeParse(body.input);
    if(!parsed.success)return NextResponse.json({error:"Invalid scenario input",details:parsed.error.flatten()},{status:400});
    if(!body.result || !body.result.costs || !body.result.scaling)return NextResponse.json({error:"Missing estimate result"},{status:400});
    const saved=await prisma.scenario.create({data:{name:parsed.data.name,input:parsed.data as any,result:body.result as any}});
    return NextResponse.json({id:saved.id,shareUrl:`/scenario/${saved.id}`},{status:201});
  }catch{return NextResponse.json({error:"Could not save scenario. Check DATABASE_URL and database schema."},{status:503})}
}
