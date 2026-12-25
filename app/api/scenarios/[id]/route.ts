import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
export async function GET(_:Request,{params}:{params:Promise<{id:string}>}){
  try{const {id}=await params;const item=await prisma.scenario.findUnique({where:{id}});if(!item)return NextResponse.json({error:"Not found"},{status:404});return NextResponse.json(item)}
  catch{return NextResponse.json({error:"Database unavailable"},{status:503})}
}
export async function DELETE(_:Request,{params}:{params:Promise<{id:string}>}){
  try{const {id}=await params;await prisma.scenario.delete({where:{id}});return NextResponse.json({deleted:true})}
  catch{return NextResponse.json({error:"Scenario not found or database unavailable"},{status:404})}
}
