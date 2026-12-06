import { headers } from 'next/headers';
export async function serviceOrigin(){
 const h=await headers(); const expected=process.env.NEXORA_PREVIEW_ORIGIN || 'http://127.0.0.1:3195';
 if(h.get('origin')!==expected || h.get('host')!==new URL(expected).host) throw Error('Unexpected origin');
}
export const path='/panel/service-edit.html', perm='nexora.service_pricing.manage';
export const online=['فعال','غیرفعال','پس از مشاوره'], rules=['پایه','سطح متخصص','زمان اوج'], audiences=['بانوان','آقایان','مطابق سیاست شعبه'];
