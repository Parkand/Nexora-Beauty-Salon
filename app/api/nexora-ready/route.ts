import { db } from '@/lib/nexora-local';

export const runtime='nodejs';
export async function GET(request:Request) {
 const nonce=process.env.NEXORA_LOCAL_BOOT_ID;
 if(!nonce || request.headers.get('host')!=='127.0.0.1:3195' || request.headers.get('x-nexora-boot-id')!==nonce) return new Response(null,{status:404});
 try {
  await db()`select 1 from salon.local_sessions limit 1`;
  return new Response(nonce,{headers:{'cache-control':'no-store'}});
 } catch { return new Response(null,{status:503}); }
}
