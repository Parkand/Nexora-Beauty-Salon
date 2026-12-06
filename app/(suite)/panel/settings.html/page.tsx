import SharedFrame from '@/components/nexora-frame/SharedFrame';
import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { saveBranchSettings, signOut } from '@/lib/nexora-actions';
import { branchSettingsPath, settingsPermission } from '@/lib/nexora-branch-settings';
import { branchAccess, db, session, uuid } from '@/lib/nexora-local';

export const metadata: Metadata = { title: 'تنظیمات شعبه | نکسورا' };

type Branch = {
  id: string; name: string; code: string;
  booking_notice_minutes: number | null; cancellation_minutes: number | null; locale: string | null;
};
const messages = {
  saved: 'تنظیمات شعبه ذخیره شد.',
  invalid: 'مقدار دقیقه‌ها و کد محلی را بررسی کنید.',
  denied: 'برای ویرایش این شعبه مجوز ندارید.',
  unavailable: 'ذخیره انجام نشد. دوباره تلاش کنید.',
} as const;

export default async function Page({searchParams}: {
  searchParams: Promise<{branch?: string | string[]; result?: string | string[]}>;
}) {
  const account = await session();
  if (!account) redirect('/customer/login.html');
  const {branch, result} = await searchParams;
  let branches: Branch[] = [];
  let unavailable = false;
  if (account.staff_id) {
    try {
      const sql = db();
      branches = await sql<Branch[]>`
        select b.id,b.name,b.code,s.booking_notice_minutes,s.cancellation_minutes,s.locale
        from salon.branches b left join salon.branch_settings s on s.branch_id=b.id
        where b.id in (${branchAccess(sql, account.staff_id, settingsPermission)})
        order by b.name,b.code
      `;
    } catch {
      console.error('Branch settings read failed');
      unavailable = true;
    }
  }
  const selected = branch === undefined ? branches[0]
    : typeof branch === 'string' && uuid(branch) ? branches.find(row => row.id === branch.toLowerCase()) : undefined;
  const message = selected && typeof result === 'string' && Object.hasOwn(messages, result)
    ? messages[result as keyof typeof messages] : null;

  return <SharedFrame><div className="public narrow" dir="rtl">
    <header className="intro">
      <div className="intro-copy"><p className="eyebrow">پنل شعبه</p><h1>تنظیمات شعبه</h1></div>
      <div className="actions">
        {account.staff_id ? <Link className="btn" href="/panel/pos.html">صندوق</Link> : <Link className="btn" href="/customer/my-orders.html">فاکتورهای من</Link>}
        <form action={signOut}><button className="btn" type="submit">خروج</button></form>
      </div>
    </header>
    {unavailable ? <p className="box" role="alert">خواندن تنظیمات شعبه ممکن نبود.</p>
      : !branches.length ? <p className="box" role="alert">برای مدیریت هیچ شعبهٔ فعالی مجوز ندارید.</p>
      : <>
        <nav className="box actions" aria-label="شعب مجاز">
          {branches.map(item => <Link key={item.id} className="btn" aria-current={item.id === selected?.id ? 'page' : undefined} href={`${branchSettingsPath}?branch=${item.id}`}>{item.name} ({item.code})</Link>)}
        </nav>
        {!selected ? <p className="box" role="alert">شعبهٔ انتخاب‌شده معتبر یا در دسترس نیست.</p>
          : <section className="box" aria-labelledby="branch-settings-title">
            <div className="boxhead"><h2 id="branch-settings-title">{selected.name}</h2></div>
            {message && <p role={result === 'saved' ? 'status' : 'alert'}>{message}</p>}
            {selected.locale === null && <p className="sub">برای این شعبه هنوز تنظیماتی ثبت نشده است.</p>}
            <form action={saveBranchSettings}>
              <input type="hidden" name="branch" value={selected.id} />
              <div className="form-grid">
                <label className="field">حداقل فاصلهٔ ثبت تا شروع رزرو (دقیقه)<input name="booking_notice_minutes" defaultValue={selected.booking_notice_minutes ?? ''} inputMode="numeric" maxLength={10} required /></label>
                <label className="field">مهلت لغو پیش از شروع رزرو (دقیقه)<input name="cancellation_minutes" defaultValue={selected.cancellation_minutes ?? ''} inputMode="numeric" maxLength={10} required /></label>
                <label className="field">کد محلی (مانند fa-IR)<input name="locale" defaultValue={selected.locale ?? ''} dir="ltr" maxLength={35} required /></label>
              </div>
              <div className="form-actions"><button className="btn primary" type="submit">ذخیرهٔ تنظیمات</button></div>
            </form>
          </section>}
      </>}
  </div></SharedFrame>;
}
