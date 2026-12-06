import {session,db,branchAccess,uuid} from '@/lib/nexora-local';
import {perm} from '@/lib/service-config';
import {photo} from '@/lib/catalog-photo';
export async function GET(req:Request){const q=new URL(req.url).searchParams,b=q.get('b')||'',k=q.get('k')||'',a=await session();if(!a?.staff_id||!uuid(b)||!k||k.length>600)return new Response(null,{status:404});const sql=db(),access=branchAccess(sql,a.staff_id,perm);if(!(await sql`select id from salon.branches where id=${b} and id in (${access})`).length)return new Response(null,{status:404});const bytes=await photo(b,k);return bytes?new Response(new Uint8Array(bytes),{headers:{'Content-Type':'image/webp','Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'}}):new Response(null,{status:404});}
