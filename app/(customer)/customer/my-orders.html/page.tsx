import Link from 'next/link';
import { redirect } from 'next/navigation';
import { db,session } from '@/lib/nexora-local';
import { signOut } from '@/lib/nexora-actions';

export default async function MyOrders() {
 const user=await session();
 if(!user) redirect('/customer/login.html');
 if(!user.customer_id) redirect('/panel/pos.html');
 const orders=await db()`select i.number,i.total,i.unit,o.state,b.name,coalesce((select sum(p.amount) from salon.payments p where p.order_id=o.id and p.status='captured'),0)::text as paid from salon.orders o join salon.invoices i on i.order_id=o.id join salon.branches b on b.id=o.branch_id where o.customer_id=${user.customer_id} order by i.issued_at desc,i.id limit 100`;
 const unit=(s:string)=>s==='IRR'?'ریال':'تومان';
 const state:Record<string,string>={confirmed:'تأییدشده',cancelled:'لغوشده',draft:'پیش‌نویس'};
 return <main className="public" dir="rtl" style={{padding:'2rem'}}><Link href="/">صفحهٔ اصلی</Link><h1>فاکتورهای من</h1><p>پرداخت آنلاین انجام نمی‌شود. پرداخت تأییدشده را صندوق شعبه ثبت می‌کند.</p><form action={signOut}><button>خروج</button></form>
 {!orders.length && <p>فاکتوری برای حساب شما ثبت نشده است.</p>}
 <ul>{orders.map(o=><li key={o.number}><strong>{o.number}</strong> · {o.name} · {state[o.state]} · کل: {o.total} {unit(o.unit)} · ثبت‌شده: {o.paid} · مانده: {(BigInt(o.total)-BigInt(o.paid)).toString()}</li>)}</ul></main>;
}
