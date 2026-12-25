import { NextResponse } from "next/server";
import { z } from "zod";
const outputSchema=z.object({name:z.string(),users:z.number().int().positive(),template:z.enum(["college-erp","food-delivery","ecommerce","custom"]),storageGb:z.number().nonnegative(),dataOutGb:z.number().nonnegative(),needsOsControl:z.boolean(),dataMustStayOnCampus:z.boolean(),traffic:z.array(z.number().nonnegative()).length(24)});
export async function POST(req:Request){
  const key=process.env.NVIDIA_API_KEY;
  if(!key)return NextResponse.json({error:"AI parser is optional. Set NVIDIA_API_KEY to enable it."},{status:503});
  try{
    const {description}=await req.json();if(typeof description!=="string"||description.length<5||description.length>3000)return NextResponse.json({error:"Provide a description between 5 and 3000 characters."},{status:400});
    const response=await fetch("https://integrate.api.nvidia.com/v1/chat/completions",{method:"POST",headers:{"Authorization":`Bearer ${key}`,"Content-Type":"application/json"},body:JSON.stringify({model:process.env.NVIDIA_MODEL||"nvidia/nemotron-3.5-super-vl-120b-a12b",temperature:0.1,max_tokens:1200,response_format:{type:"json_object"},messages:[{role:"system",content:"Convert the workload description into JSON only. Required fields: name, users, template (college-erp|food-delivery|ecommerce|custom), storageGb, dataOutGb, needsOsControl, dataMustStayOnCampus, traffic (exactly 24 hourly requests-per-second numbers). If a value is not specified, use conservative defaults: users 100, storageGb 20, dataOutGb 50, booleans false, template custom, traffic 24 values of 10. Do not add fields."},{role:"user",content:description}]})});
    if(!response.ok)return NextResponse.json({error:"NVIDIA API request failed",status:response.status},{status:502});
    const payload=await response.json();const content=payload.choices?.[0]?.message?.content;
    const parsed=outputSchema.safeParse(JSON.parse(content));if(!parsed.success)return NextResponse.json({error:"AI returned invalid workload data",details:parsed.error.flatten()},{status:502});
    return NextResponse.json(parsed.data);
  }catch{return NextResponse.json({error:"Could not parse AI response. Try a shorter description."},{status:502})}
}
