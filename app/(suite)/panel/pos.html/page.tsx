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
 return <main dir="rtl" style={{padding:'2rem'}}><Link href="/">صفحهٔ اصلی</Link><h1>صندوق · ثبت دستی پرداخت</h1><p>این صفحه فقط پرداخت خارج از سامانه را ثبت می‌کند. هیچ مبلغی برداشت یا واریز نمی‌شود.</p>
 <form action={signOut}><button>خروج</button></form>
 {result && Object.hasOwn(messages,result) && <p role="status">{messages[result]}</p>}
 {!allowed.length && <p>حساب شما مجوز صندوق برای هیچ شعبهٔ فعالی ندارد.</p>}
 {!!allowed.length && <form method="get"><label>شمارهٔ دقیق سفارش یا فاکتور <input name="q" defaultValue={search} maxLength={64} dir="ltr" /></label><button>جست‌وجو</button></form>}
 {typeof id==='string' && !picked && <p>فاکتور پیدا نشد یا دسترسی ندارید.</p>}
 {!!allowed.length && <><h2>فاکتورها</h2>{!orders.length && <p>فاکتوری پیدا نشد.</p>}<ul>{orders.map(o=><li key={o.id}><Link href={`/panel/pos.html?id=${o.id}`}>{o.invoice_no} · {o.number} · {o.name} · {states[o.state]}</Link></li>)}</ul></>}
 {picked && <section><h2>{picked.invoice_no} · {states[picked.state]}</h2><p>کل: {picked.total} {unit(picked.unit)} · مانده: {remaining.toString()} {unit(picked.unit)}</p>
 {record.includes(picked.branch_id) && remaining>0n && picked.state==='confirmed' && <form action={savePayment} style={{display:'grid',gap:8,maxWidth:430}}><input type="hidden" name="id" value={picked.id}/><input type="hidden" name="action" value="record"/><input type="hidden" name="currency" value={picked.unit}/><input type="hidden" name="request" value={randomUUID()}/><label>مبلغ ({unit(picked.unit)}) <input name="amount" inputMode="numeric" pattern="[1-9][0-9]{0,18}" required dir="ltr"/></label><label>روش <select name="method"><option value="cash">نقد</option><option value="card">کارت‌خوان</option></select></label><label>شمارهٔ رسید (بدون شمارهٔ کارت) <input name="reference" maxLength={100} required/></label><button>ثبت دستی</button></form>}
 <h3>سوابق پرداخت</h3>{!payments.length && <p>پرداختی ثبت نشده است.</p>}
 <ul>{payments.map(p=><li key={p.id}><p>{p.amount} {unit(picked.unit)} · {methods[p.method]} · {states[p.status]}{p.reference && <> · رسید: {p.reference}</>}{p.reason && <> · علت: {p.reason}</>}</p>
 {p.reference && p.status==='captured' && reverse.includes(picked.branch_id) && <form action={savePayment}><input type="hidden" name="id" value={picked.id}/><input type="hidden" name="action" value="reverse"/><input type="hidden" name="payment" value={p.id}/><label>علت برگشت ثبت <input name="reason" maxLength={300} required/></label><button>برگشت ثبت (بدون انتقال وجه)</button></form>}</li>)}</ul>
 </section>}</main>;
}
