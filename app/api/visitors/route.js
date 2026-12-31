import {PrismaClient} from '@prisma/client';
export const dynamic='force-dynamic';
const db=process.env.DATABASE_URL?new PrismaClient():null;
const off=()=>Response.json({error:'Database not configured'},{status:503});
export async function GET(){
  if(!db)return off();
  return Response.json(await db.visitor.findMany({orderBy:{createdAt:'desc'},take:1000}));
}
export async function POST(req){
  if(!db)return off();
  const b=await req.json().catch(()=>({}));
  const clean=(k,n)=>String(b[k]??'').trim().slice(0,n);
  const data={name:clean('name',60),org:clean('org',80),role:clean('role',30),note:clean('note',140)};
  if(!data.name||!data.org)return Response.json({error:'Name and organization required'},{status:400});
  return Response.json(await db.visitor.create({data}),{status:201});
}
