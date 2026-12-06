import styles from './login.module.css';
import LoginTheme from './LoginTheme';
import { redirect } from 'next/navigation';
import { signInForServices } from '@/lib/nexora-actions';
import { session } from '@/lib/nexora-local';
export const dynamic = 'force-dynamic';
export default async function ServiceLogin({searchParams}:{searchParams: Promise<{error?:string}>}) {
 const account = await session().catch(() => undefined);
 if(account) redirect('/panel/service-edit.html');
 const {error} = await searchParams;
 return <main dir="rtl" className={styles.stage}><section className={styles.card} aria-labelledby="login-title">
 <header className={styles.bar}><span lang="en" dir="ltr" className={styles.brand}>NEXORA</span><LoginTheme/></header>
 <div><h1 id="login-title">ورود به پنل شعبه</h1><p className={styles.caption}>مدیریت خدمات و قیمت‌گذاری</p></div>
 {error && <p role="alert">{error==='unavailable'?'سرویس ورود موقتاً در دسترس نیست.':error==='throttled'?'تعداد تلاش‌ها زیاد است؛ چند دقیقه صبر کنید.':'نام کاربری یا رمز درست نیست.'}</p>}
 <form action={signInForServices}><label className="field">نام کاربری<input name="username" required maxLength={64} autoComplete="username" dir="ltr"/></label>
 <label className="field">رمز عبور<input type="password" name="password" required maxLength={256} autoComplete="current-password" dir="ltr"/></label>
 <button className="btn primary">ادامه و ورود به پنل</button></form></section></main>;
}
