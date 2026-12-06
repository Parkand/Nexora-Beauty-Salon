import SharedFrame from '@/components/nexora-frame/SharedFrame';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { randomUUID } from 'node:crypto';
import { branchAccess, db, session, uuid } from '@/lib/nexora-local';
import { savePayment, signOut } from '@/lib/nexora-actions';

const messages:Record<string,string>={recorded:'پرداخت ثبت شد.',reversed:'اثر پرداخت در این سامانه برگشت داده شد؛ وجهی جابه‌جا نشد.','already-recorded':'همین درخواست قبلاً ثبت شده است.',denied:'اجازهٔ انجام عملیات را ندارید.',invalid:'ورودی معتبر نیست.',duplicate:'رسید یا درخواست تکراری است.',state:'سفارش باید تأیید شده و واحد مبلغ مطابق فاکتور باشد.',over:'مبلغ بیشتر از ماندهٔ قابل پرداخت است.','not-reversible':'فقط ثبت دستی قطعی و برگشت‌نخورده قابل برگشت است.',unavailable:'ثبت انجام نشد. وضعیت فاکتور را دوباره بررسی کنید.'};
const methods:Record<string,string>={cash:'نقد',card:'کارت‌خوان',gateway:'درگاه (سوابق)',wallet:'کیف پول'};
const states:Record<string,string>={captured:'قطعی',pending:'در انتظار',failed:'ناموفق',refunded:'برگشتی',confirmed:'تأییدشده',cancelled:'لغوشده',draft:'پیش‌نویس'};
const unit=(s:string)=>s==='IRR'?'ریال':'تومان';
export default async function POS({searchParams}:{searchParams:Promise<{id?:string,result?:string,q?:string}>}) {
 const user=await session();
 if(!user) redirect('/customer/login.html');
 const {id,result,q}=await searchParams;
 const search=typeof q==='string'?q.trim().slice(0,64):'';
 const sql=db();
 const record=(await branchAccess(sql,user.staff_id,'nexora.payment.record')).map(r=>r.branch_id as string);
 const reverse=(await branchAccess(sql,user.staff_id,'nexora.payment.reverse')).map(r=>r.branch_id as string);
 const allowed=[...new Set([...record,...reverse])];
 const [picked]=allowed.length && typeof id==='string' && uuid(id) ? await sql`select o.id,o.number,o.state,o.unit,o.branch_id,i.number as invoice_no,i.total from salon.orders o join salon.invoices i on i.order_id=o.id where o.id=${id} and o.branch_id=any(${sql.array(allowed,2950)})` : [];
 const orders=allowed.length ? await sql`select o.id,o.number,o.state,i.number as invoice_no,b.name from salon.orders o join salon.invoices i on i.order_id=o.id join salon.branches b on b.id=o.branch_id where o.branch_id=any(${sql.array(allowed,2950)}) and (${search}='' or o.number=${search} or i.number=${search}) order by i.issued_at desc,i.id limit 75` : [];
 const payments=picked ? await sql`select p.id,p.amount,p.method,p.status,l.reference,l.reason from salon.payments p left join salon.manual_payment_log l on l.payment_id=p.id where p.order_id=${picked.id} order by p.created_at desc,p.id` : [];
 const remaining=picked ? BigInt(picked.total)-payments.reduce((s,p)=>s+(p.status==='captured'?BigInt(p.amount):0n),0n) : 0n;
 return (
  <SharedFrame><div className="public" dir="rtl">
   <header className="intro">
    <div className="intro-copy"><p className="eyebrow">مدیریت شعبه</p><h1>صندوق و پرداخت‌ها</h1><p className="lede">ثبت و برگشت پرداخت دستی فاکتورها؛ هیچ وجهی از طریق سامانه جابه‌جا نمی‌شود.</p></div>
    <div className="actions"><Link className="btn" href="/">صفحهٔ اصلی</Link><form action={signOut}><button className="btn" type="submit">خروج</button></form></div>
   </header>
   {result && Object.hasOwn(messages,result) && <div className="box" role="status">{messages[result]}</div>}
   {!allowed.length && <section className="box"><h2>دسترسی صندوق</h2><p className="note">حساب شما مجوز صندوق برای هیچ شعبهٔ فعالی ندارد.</p></section>}
   {!!allowed.length && <section className="box" aria-labelledby="invoice-search">
    <div className="boxhead"><h2 id="invoice-search">جست‌وجوی فاکتور</h2><span className="tag">{allowed.length.toLocaleString('fa-IR')} شعبهٔ مجاز</span></div>
    <form method="get"><label className="field">شمارهٔ دقیق سفارش یا فاکتور <input name="q" defaultValue={search} maxLength={64} dir="ltr"/></label><div className="form-actions"><button className="btn primary" type="submit">جست‌وجو</button>{search && <Link className="btn" href="/panel/pos.html">پاک کردن جست‌وجو</Link>}</div></form>
   </section>}
   {typeof id==='string' && !picked && <div className="box" role="status">فاکتور پیدا نشد یا دسترسی ندارید.</div>}
   {!!allowed.length && <section className="box" aria-labelledby="invoice-list">
    <div className="boxhead"><h2 id="invoice-list">فاکتورها</h2><span className="tag">{orders.length.toLocaleString('fa-IR')} نتیجه</span></div>
    {!orders.length ? <p className="note">{search ? 'فاکتوری با این شماره در شعبه‌های مجاز پیدا نشد.' : 'فعلاً فاکتوری برای نمایش در شعبه‌های مجاز وجود ندارد.'}</p> :
     <div className="grid">{orders.map(o=><Link className="cardlink" key={o.id} href={`/panel/pos.html?id=${o.id}#invoice-detail`} aria-current={picked?.id===o.id?'location':undefined}><h3>فاکتور <bdi>{o.invoice_no}</bdi></h3><p className="sub">سفارش <bdi>{o.number}</bdi> · {o.name}</p><span className="tag">{states[o.state] ?? o.state}</span></Link>)}</div>}
   </section>}
   {picked && <section id="invoice-detail" className="box" aria-labelledby="invoice-title">
    <div className="boxhead"><h2 id="invoice-title">فاکتور <bdi>{picked.invoice_no}</bdi></h2><span className="tag">{states[picked.state] ?? picked.state}</span></div>
    <div className="stats"><div className="stat"><span className="sub">مبلغ کل</span><strong>{picked.total} {unit(picked.unit)}</strong></div><div className="stat"><span className="sub">ماندهٔ قابل پرداخت</span><strong>{remaining.toString()} {unit(picked.unit)}</strong></div></div>
    <div className="split">
     <section className="box" aria-labelledby="payment-history"><div className="boxhead"><h3 id="payment-history">سوابق پرداخت</h3></div>
      {!payments.length ? <p className="note">پرداختی ثبت نشده است.</p> : payments.map(p=><details className="sitemap-group" key={p.id}><summary>{p.amount} {unit(picked.unit)} · {methods[p.method] ?? p.method} · {states[p.status] ?? p.status}</summary>
       {p.reference && <p className="note">رسید: <bdi>{p.reference}</bdi></p>}{p.reason && <p className="note">علت: {p.reason}</p>}
       {p.reference && p.status==='captured' && reverse.includes(picked.branch_id) && <form action={savePayment} className="note"><input type="hidden" name="id" value={picked.id}/><input type="hidden" name="action" value="reverse"/><input type="hidden" name="payment" value={p.id}/><label className="field">علت برگشت ثبت <input name="reason" maxLength={300} required/></label><div className="form-actions"><button className="btn" type="submit">برگشت ثبت (بدون انتقال وجه)</button></div></form>}
      </details>)}
     </section>
     {record.includes(picked.branch_id) && remaining>0n && picked.state==='confirmed' && <section className="box" aria-labelledby="payment-entry"><div className="boxhead"><h3 id="payment-entry">ثبت پرداخت دستی</h3></div>
      <form action={savePayment}><input type="hidden" name="id" value={picked.id}/><input type="hidden" name="action" value="record"/><input type="hidden" name="currency" value={picked.unit}/><input type="hidden" name="request" value={randomUUID()}/><div className="form-grid">
       <label className="field wide">مبلغ ({unit(picked.unit)}) <input name="amount" inputMode="numeric" pattern="[1-9][0-9]{0,18}" required dir="ltr"/></label><label className="field wide">روش پرداخت <select name="method"><option value="cash">نقد</option><option value="card">کارت‌خوان</option></select></label><label className="field wide">شمارهٔ رسید (بدون شمارهٔ کارت) <input name="reference" maxLength={100} required/></label>
      </div><div className="form-actions"><button className="btn primary" type="submit">ثبت دستی پرداخت</button></div></form>
     </section>}
    </div>
   </section>}
  </div></SharedFrame>
 );
}
