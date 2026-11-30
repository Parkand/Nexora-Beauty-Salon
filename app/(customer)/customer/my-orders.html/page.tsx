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
 return (
  <main className="public" dir="rtl">
   <header className="intro"><div className="intro-copy"><p className="eyebrow">حساب مشتری</p><h1>فاکتورهای من</h1><p className="lede">وضعیت فاکتورها و پرداخت‌هایی را که صندوق شعبه ثبت کرده است اینجا ببینید.</p></div><div className="actions"><Link href="/" className="btn">صفحهٔ اصلی</Link><form action={signOut}><button className="btn" type="submit">خروج</button></form></div></header>
   <section className="box" aria-labelledby="orders-title"><div className="boxhead"><h2 id="orders-title">فهرست فاکتورها</h2><span className="tag">{orders.length.toLocaleString('fa-IR')} فاکتور</span></div>
    {!orders.length ? <div className="note"><p>هنوز فاکتوری برای این حساب ثبت نشده است.</p><Link href="/customer/catalog.html" className="inline">مشاهدهٔ خدمات</Link></div> : <div className="grid">{orders.map(o=><article className="cardlink" key={o.number}><h3>فاکتور <bdi>{o.number}</bdi></h3><p className="sub">{o.name}</p><span className="tag">{state[o.state] ?? o.state}</span><dl className="picked"><div><dt>مبلغ کل</dt><dd>{o.total} {unit(o.unit)}</dd></div><div><dt>پرداخت ثبت‌شده</dt><dd>{o.paid} {unit(o.unit)}</dd></div><div><dt>مانده</dt><dd>{(BigInt(o.total)-BigInt(o.paid)).toString()} {unit(o.unit)}</dd></div></dl></article>)}</div>}
    <p className="note">پرداخت آنلاین انجام نمی‌شود. پرداخت تأییدشده را صندوق شعبه ثبت می‌کند.</p>
   </section>
  </main>
 );
}
