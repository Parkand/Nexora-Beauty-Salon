export const services=[{id:'hair',name:'کوتاهی مو',desc:'کوتاهی و حالت‌دهی',item:'کوتاهی لایه‌ای + حالت‌دهی',price:1200000},{id:'nails',name:'کاشت ناخن',desc:'مانیکور و پدیکور',item:'فرنچ کلاسیک',price:1800000},{id:'makeup',name:'میکاپ',desc:'آرایش حرفه‌ای و گریم',item:'میکاپ روزانه',price:1600000}];
export const staff=[{id:'tanaz',name:'طناز احمدی',job:'متخصص کاشت ناخن',rating:'۴٫۷'},{id:'mahsa',name:'مهسا کریمی',job:'متخصص رنگ مو',rating:'۴٫۷'},{id:'niloufar',name:'نیلوفر رضایی',job:'متخصص رنگ مو',rating:'۴٫۸'},{id:'sara',name:'سارا محمدی',job:'متخصص کاشت ناخن',rating:'۴٫۹'}];
export const slots=['۱۰:۰۰','۱۰:۱۰','۱۰:۲۰','۱۰:۳۰','۱۰:۴۰'];
export const bookingUrl='/reference-ui/booking/index.html', landingUrl='/reference-ui/index.html';
export const landingPanels:Record<string,{title:string;text?:string;links?:string[][]}>={
 menu:{title:'منوی نکسورا',links:[['خانه','#top'],['خدمات محبوب','#services'],['درباره نکسورا','#about'],['رزرو نوبت',bookingUrl]]},
 hair:{title:'رنگ مو',text:'رنگ، مش و بالیاژ با توجه به تناژ پوست و استایل شما. در صفحهٔ رزرو فعلی، امکان رزرو مستقل رنگ مو هنوز اضافه نشده است.',links:[['مشاهدهٔ خدمات قابل رزرو',bookingUrl+'#services']]},
 nails:{title:'کاشت ناخن',text:'برای دیدن گزینه‌های کاشت ناخن، انتخاب متخصص و ساعت مراجعه، وارد صفحهٔ رزرو شوید.',links:[['رفتن به انتخاب خدمات',bookingUrl+'#services']]},
 orders:{title:'سفارشات',text:'در نسخهٔ نمایشی، تاریخچهٔ سفارش‌ها ذخیره نمی‌شود. می‌توانید فرایند رزرو را به‌صورت آزمایشی ببینید.',links:[['صفحهٔ رزرو',bookingUrl]]},
 profile:{title:'پروفایل',text:'این نسخهٔ نمایشی به سامانهٔ حساب کاربری متصل نیست.'},
};
export const money=(n:number)=>n.toLocaleString('fa-IR')+' تومان';
