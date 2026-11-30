import Link from 'next/link';
import { redirect } from 'next/navigation';
import { session } from '@/lib/nexora-local';
import { signIn } from '@/lib/nexora-actions';

export default async function Login({searchParams}:{searchParams:Promise<{error?:string}>}) {
  const user=await session();
  if(user) redirect(user.staff_id ? '/panel/pos.html' : '/customer/my-orders.html');
  const {error}=await searchParams;
  return <main className="public" dir="rtl" style={{padding:'2rem'}}><Link href="/">صفحهٔ اصلی</Link><h1>ورود محلی نکسورا</h1>
    <p>به‌جای پیامک، با نام کاربری و رمز وارد شوید. حساب را مدیر سامانه ایجاد می‌کند.</p>
    {error && <p role="alert">{error==='throttled'?'تلاش بیش از حد؛ چند دقیقه صبر کنید.':'نام کاربری یا رمز معتبر نیست.'}</p>}
    <form action={signIn} style={{display:'grid',gap:12,maxWidth:350}}><label>نام کاربری <input name="username" required minLength={3} maxLength={64} dir="ltr" autoComplete="username" /></label><label>رمز <input name="password" type="password" required minLength={12} maxLength={256} dir="ltr" autoComplete="current-password" /></label><button type="submit">ورود</button></form>
  </main>;
}
