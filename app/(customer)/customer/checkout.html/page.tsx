import Link from 'next/link';
export default function Checkout() {
 return <main className="public" dir="rtl" style={{padding:'2rem'}}><h1>پرداخت در شعبه</h1><p>این مرحله مبلغی دریافت نمی‌کند و رزرو یا فاکتور جدید نمی‌سازد. برای مشاهدهٔ فاکتورهای ثبت‌شده وارد حساب خود شوید؛ پرداخت بیرون از سایت را صندوق ثبت می‌کند.</p><Link href="/customer/my-orders.html">فاکتورهای من</Link> · <Link href="/customer/catalog.html">بازگشت به خدمات</Link></main>;
}
