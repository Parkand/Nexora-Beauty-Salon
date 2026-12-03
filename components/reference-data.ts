export const services=[{id:'hair',name:'کوتاهی مو',desc:'کوتاهی و حالت‌دهی',item:'کوتاهی لایه‌ای + حالت‌دهی',price:1200000},{id:'nails',name:'کاشت ناخن',desc:'مانیکور و پدیکور',item:'فرنچ کلاسیک',price:1800000},{id:'makeup',name:'میکاپ',desc:'آرایش حرفه‌ای و گریم',item:'میکاپ روزانه',price:1600000}];
export const staff=[{id:'tanaz',name:'طناز احمدی',job:'متخصص کاشت ناخن',rating:'۴٫۷'},{id:'mahsa',name:'مهسا کریمی',job:'متخصص رنگ مو',rating:'۴٫۷'},{id:'niloufar',name:'نیلوفر رضایی',job:'متخصص رنگ مو',rating:'۴٫۸'},{id:'sara',name:'سارا محمدی',job:'متخصص کاشت ناخن',rating:'۴٫۹'}];
export const slots=['۱۰:۰۰','۱۰:۱۰','۱۰:۲۰','۱۰:۳۰','۱۰:۴۰'];
export const bookingUrl='/reference-ui/booking/index.html', landingUrl='/';
export const liveBookingUrl='/customer/catalog.html', loginUrl='/customer/login.html';
export const landingPanels:Record<string,{title:string;text?:string;links?:string[][]}>={
 menu:{title:'منوی نکسورا',links:[['خانه','#top'],['خدمات محبوب','#services'],['درباره نکسورا','#about'],['پیش‌نمایش رزرو',bookingUrl],['رزرو آنلاین سالن',liveBookingUrl],['ورود به حساب کاربری',loginUrl]]},
 hair:{title:'رنگ مو',text:'رنگ، مش و بالیاژ با توجه به تناژ پوست و استایل شما. در صفحهٔ رزرو فعلی، امکان رزرو مستقل رنگ مو هنوز اضافه نشده است.',links:[['مشاهدهٔ خدمات قابل رزرو',bookingUrl+'#services']]},
 nails:{title:'کاشت ناخن',text:'برای دیدن گزینه‌های کاشت ناخن، انتخاب متخصص و ساعت مراجعه، وارد صفحهٔ رزرو شوید.',links:[['رفتن به انتخاب خدمات',bookingUrl+'#services']]},
 orders:{title:'سفارشات',text:'برای مشاهدهٔ سفارش‌های خود، وارد حساب نکسورا شوید.',links:[['مشاهدهٔ سفارش‌ها','/customer/my-orders.html']]},
 profile:{title:'پروفایل',text:'با حساب نکسورا وارد شوید یا پروفایل فعلی خود را ببینید.',links:[['ورود به حساب کاربری',loginUrl],['پروفایل مشتری','/customer/profile.html']]},
};
export const money=(n:number)=>n.toLocaleString('fa-IR')+' تومان';
