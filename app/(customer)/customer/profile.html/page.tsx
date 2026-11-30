import Link from 'next/link';
import { redirect } from 'next/navigation';
import { updateCustomerProfile } from '@/lib/nexora-actions';
import { db, session } from '@/lib/nexora-local';

const path = '/customer/profile.html';
const messages = {
  saved: 'اطلاعات پروفایل ذخیره شد.',
  invalid: 'نام و شمارهٔ تماس را بررسی کنید. شماره باید با کد کشور وارد شود.',
  unavailable: 'ذخیره انجام نشد. دوباره تلاش کنید.',
} as const;

export default async function CustomerProfile({searchParams}: {
  searchParams: Promise<{result?: string}>;
}) {
  const user = await session();
  if (!user) redirect('/customer/login.html');
  if (!user.customer_id) redirect('/panel/pos.html');

  const [profile] = await db()<{full_name: string; phone_e164: string | null}[]>`
    select full_name, phone_e164 from salon.customers where id=${user.customer_id} and active
  `;
  if (!profile) redirect('/customer/login.html');
  const {result} = await searchParams;
  const message = typeof result === 'string' && Object.hasOwn(messages, result)
    ? messages[result as keyof typeof messages] : null;

  return <main className="public narrow" dir="rtl">
    <header className="intro">
      <div className="intro-copy"><p className="eyebrow">حساب مشتری</p><h1>پروفایل من</h1><p className="lede">نام و شمارهٔ تماس حساب خود را به‌روز کنید.</p></div>
      <Link className="btn" href="/customer/my-orders.html">فاکتورهای من</Link>
    </header>
    {message && <p className="box" role={result === 'saved' ? 'status' : 'alert'}>{message}</p>}
    <section className="box" aria-labelledby="profile-title">
      <div className="boxhead"><h2 id="profile-title">اطلاعات تماس</h2></div>
      <form action={updateCustomerProfile}>
        <div className="form-grid">
          <label className="field">نام و نام خانوادگی <input name="full_name" defaultValue={profile.full_name} autoComplete="name" maxLength={120} required /></label>
          <label className="field">شمارهٔ تماس (اختیاری) <input name="phone_e164" defaultValue={profile.phone_e164 ?? ''} aria-describedby="phone-help" type="tel" autoComplete="tel" dir="ltr" maxLength={16} /></label>
        </div>
        <p id="phone-help" className="sub">شماره را با علامت + و کد کشور، بدون فاصله وارد کنید.</p>
        <div className="form-actions"><button className="btn primary" type="submit">ذخیرهٔ پروفایل</button><Link className="btn" href={path}>بازخوانی اطلاعات</Link></div>
      </form>
    </section>
  </main>;
}
