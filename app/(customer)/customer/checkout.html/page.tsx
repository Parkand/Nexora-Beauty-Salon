import Link from 'next/link';

export default function Checkout() {
 return (
  <main className="public narrow" dir="rtl">
   <header className="intro"><div className="intro-copy"><p className="eyebrow">راهنمای پرداخت</p><h1>پرداخت در شعبه</h1><p className="lede">پرداخت خارج از سایت را صندوق شعبه روی فاکتور ثبت می‌کند.</p></div><span className="pill">بدون پرداخت آنلاین</span></header>
   <section className="box" aria-labelledby="checkout-next">
    <div className="boxhead"><h2 id="checkout-next">مشاهدهٔ فاکتورهای ثبت‌شده</h2></div>
    <p>برای دیدن فاکتورها و ماندهٔ آن‌ها، وارد حساب مشتری خود شوید.</p>
    <p className="note">این صفحه مبلغی دریافت نمی‌کند و رزرو یا فاکتور جدیدی نمی‌سازد.</p>
    <div className="form-actions"><Link className="btn primary" href="/customer/my-orders.html">فاکتورهای من</Link><Link className="btn" href="/customer/catalog.html">بازگشت به خدمات</Link></div>
   </section>
  </main>
 );
}
