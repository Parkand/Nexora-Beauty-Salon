'use client';
import { createContext, createElement, useContext, type ReactNode, type CSSProperties } from 'react';
import { services, staff, slots, landingUrl, landingPanels, liveBookingUrl, loginUrl, money } from './reference-data';
import type { useReferencePage } from './use-reference-page';

const paths: Record<string,string> = {
 menu:'M3 6h18M3 12h18M3 18h18',user:'M4 22a8 8 0 0 1 16 0',search:'m15 15 6 6',close:'m6 6 12 12M18 6 6 18',check:'m4 12 5 5L20 6',chevron:'m10 6 6 6-6 6',arrow:'M3 12h17m-7-7 7 7-7 7',info:'M12 11v6m0-10h.01',calendar:'M7 2v6m10-6v6M3 11h18m-13 5h1m6 0h1',invoice:'M6 2h9l5 5v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1h1Zm9 0v6h5M8 8h2m-2 4h2m4 0h2m-8 5h2m4 0h2',hair:'M8 17c3-3 7-8 9-15 2 3 0 8-2 11l-2 2m3 2C12 13 8 8 6 2c-2 3 0 8 2 11l2 2',nails:'M5 23c0-5-2-8-2-12 0-1 1-1.5 2-1l2 4V7c0-2 2-2 2 0v5-9c0-2 2-2 2 0v8-7c0-2 2-2 2 0v8-6c0-2 2-2 2 0v9l2-4c1-1 2 0 2 1-1 5-3 8-3 11M10 23c0-2-1-4-1-6s2-2 3 0l1 2',makeup:'M5 14V8h4v6M6 8V5c0-2 2-3 2-1v4M4 19h6m6 4h3l-.8-15h-1.4L16 23Z',dark:'M20.8 13.7A8.8 8.8 0 0 1 10.3 3.2a9 9 0 1 0 10.5 10.5Z',light:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
};
function Icon({name}:{name:string}) { return <svg viewBox="0 0 24 24" aria-hidden="true">
  {name==='user'&&<circle cx="12" cy="7" r="4"/>}{name==='search'&&<circle cx="10" cy="10" r="6.5"/>}{name==='info'&&<circle cx="12" cy="12" r="9"/>}{name==='light'&&<circle cx="12" cy="12" r="4"/>}
  {name==='hair'&&<><circle cx="6" cy="19" r="3"/><circle cx="18" cy="19" r="3"/></>}
  {name==='calendar'&&<rect x="3" y="5" width="18" height="17" rx="2"/>}{name==='makeup'&&<rect x="4" y="14" width="6" height="9" rx=".5"/>}
  <path d={paths[name]}/>{name==='makeup'&&<path d="M17 8c-5-3-2-7 .5-7 3 0 5 4 .5 7"/>}
</svg>; }
const css=(...names:(string|boolean)[])=>names.map(n=>n||'').join(' ');
function Pic({name,alt=''}:{name:string;alt?:string}){return <img src={'/reference-ui/booking/images/'+name+'.webp'} alt={alt} width="96" height="96"/>;}

const Context=createContext<ReturnType<typeof useReferencePage>|null>(null);
const useUI=()=>useContext(Context)!;
export function ReferenceProvider({state,children}:{state:ReturnType<typeof useReferencePage>;children:ReactNode}){return <Context.Provider value={state}>{children}</Context.Provider>;}
export function ReferenceTheme(){const {appearance}=useUI();const opposite=appearance.mode==='dark'?'light':'dark', word=opposite==='light'?'تم روشن':'تم تیره';return <button className="theme-toggle" type="button" data-theme-toggle="" aria-label={'تغییر به '+word} title={'تغییر به '+word} onClick={appearance.toggle}><Icon name={opposite}/><span>{word}</span></button>;}
type StyledAttribute = CSSProperties & Partial<Record<`--${string}`, string>>;
type ReferenceAttrs = {href:string; style?: StyledAttribute; [key:string]:unknown};
export function ReferenceLink({attrs,children}:{attrs:ReferenceAttrs;children:ReactNode}){const s=useUI(), nav=attrs['data-nav'];return <a {...attrs} href={s.hrefFor(attrs.href)} onClick={typeof nav==='string'?(e)=>{e.preventDefault();s.navigate(nav);}:undefined}>{children}</a>;}
export function ReferenceButton({attrs,children}:{attrs:Record<string,string>;children:ReactNode}){const s=useUI();return <button {...attrs} onClick={e=>s.open(attrs['data-panel'],e.currentTarget)}>{children}</button>;}

type BookingAttrs={ id:string; className?:string;style?:StyledAttribute; [key:string]:unknown };
export function BookingFrame({attrs,children}:{attrs:BookingAttrs;children:ReactNode}){const s=useUI();return <div {...attrs} className={s.desktop&&!s.editable&&s.appearance.mode!=='dark'?attrs.className+' exact':attrs.className}>{children}</div>;}
export function BookingButton({attrs}:{attrs:BookingAttrs}){const s=useUI(), id=attrs.id, icon=({menu:'menu',account:'user',search:'search',later:'calendar',back:'arrow'} as Record<string,string>)[id];return <button {...attrs} onClick={e=>{if(id==='back'){s.backToSpecialists();}else s.open(id,e.currentTarget);}}><span><Icon name={icon}/>{id==='later'?' مراجعه بعد':id==='back'?' بازگشت':''}</span></button>;}
export function BookingArea({tag,attrs}:{tag:string;attrs:BookingAttrs}){
 const s=useUI();const a={...attrs};let content:ReactNode;
 switch(attrs.id){
  case 'notice':content=s.notice;break;
  case 'serviceCards':content=services.map(x=>{const pressed=s.selection.has(x.id),active=pressed&&s.highlight===x.id,base=pressed&&active===(x.id==='nails');return <button key={x.id} type="button" data-service={x.id} className={css('card',pressed&&'chosen',active&&'active',base?'base':'changed')} aria-pressed={pressed} onClick={()=>s.selectService(x.id)}><span className="chip"><Icon name="chevron"/></span><span className="check"><Icon name="check"/></span><span className="service-icon"><Icon name={x.id}/></span><b>{x.name}</b><small>{x.desc}</small></button>;});break;
  case 'specialistCards':content=staff.map(x=>{const active=x.id===s.specialist,base=active===(x.id==='sara');return <button key={x.id} type="button" data-staff={x.id} className={css('card',active&&'active',base?'base':'changed')} aria-pressed={active} onClick={()=>s.chooseSpecialist(x.id)}><span className="rating" aria-label={'امتیاز '+x.rating}><span aria-hidden="true">★</span> {x.rating}</span><span className="check"><Icon name="check"/></span><Pic name={x.id}/><b>{x.name}</b><small>{x.job}</small></button>;});break;
  case 'timeCards':content=slots.map((x,i)=>{const active=i===s.slot,base=active===(i===1);return <button key={x} type="button" data-slot={i} className={css('time',active&&'active',base?'base':'changed')} aria-pressed={active} onClick={()=>s.chooseSlot(i)}>{x}</button>;});break;
  case 'invoice': {
   a.className=s.current.length===3?'pos invoice same':'pos invoice';
   content=<><h2 id="invoiceTitle" className="visual"><Icon name="invoice"/> خلاصه فاکتور نهایی</h2><div className="items">{s.current.length?s.current.map(x=><div key={x.id} className="line"><Pic name={x.id}/><div><strong>{x.name}</strong><small>{x.item}</small></div><span className="price">{money(x.price)}</span><button type="button" className="remove" data-remove={x.id} aria-label={'حذف '+x.name+' از فاکتور'} onClick={()=>s.selectService(x.id,true)}><Icon name="close"/></button></div>):<p className="empty">هنوز خدمتی انتخاب نشده است.</p>}</div><div className="totals"><div className="total"><span>جمع خدمات</span><span>{money(s.subtotal)}</span></div><div className="total discount"><span>تخفیف</span><span>{(s.discount?'−':'')+money(s.discount)}</span></div><div className="total final"><span>مبلغ قابل پرداخت</span><span>{money(s.total)}</span></div></div><div className="deposit"><button type="button" id="depositInfo" aria-label="توضیح بیعانه" onClick={e=>s.open('deposit',e.currentTarget)}><Icon name="info"/></button><b className="visual">بیعانه {money(s.deposit)}</b></div><button type="button" className="action pay" id="pay" disabled={!s.total||s.slot===null} onClick={e=>s.open('pay',e.currentTarget)}><span><Icon name="arrow"/>تأیید و پرداخت بیعانه</span></button></>;
  }
 }
 return createElement(tag,a,content);
}

export function ReferenceDialog(){
 const s=useUI();const {panel}=s;let title='',body:ReactNode;
 if(!s.booking){const data=landingPanels[panel];if(data){title=data.title;body=<>{data.text&&<p>{data.text}</p>}{data.links&&<div className="panel-links">{data.links.map(([label,url])=><a key={url} href={s.hrefFor(url)} onClick={url.startsWith('#')?s.close:undefined}>{label}</a>)}</div>}</>;}}
 else switch(panel){
  case 'menu':title='منوی نکسورا';body=<div className="dialog-list"><a href={s.hrefFor(landingUrl)}>صفحهٔ اصلی</a>{[['services','خدمات'],['gallery','گالری'],['about','درباره ما'],['contact','تماس با ما']].map(([k,label])=><button key={k} data-nav={k} onClick={()=>s.navigate(k)}>{label}</button>)}{s.appearance.mode!=='dark'&&<button id="toggleView" onClick={s.toggleEditable}>{s.editable?'نمای منطبق با تصویر مرجع':'نمای HTML قابل ویرایش'}</button>}</div>;break;
  case 'gallery':title='گالری خدمات';body=<div className="dialog-list" style={{gridTemplateColumns:'repeat(3,1fr)',textAlign:'center'}}>{services.map(x=><div key={x.id}><Pic name={x.id} alt={x.name}/><p>{x.name}</p></div>)}</div>;break;
  case 'about':title='درباره نکسورا';body=<p>نکسورا، نمونهٔ رابط رزرو سالن زیبایی برای انتخاب خدمات، متخصص و ساعت مراجعه است.</p>;break;
  case 'contact':title='تماس با ما';body=<p>اطلاعات تماس سالن در تصویر مرجع مشخص نشده است.</p>;break;
  case 'account':title='حساب کاربری';body=<div className="dialog-list"><a href={s.hrefFor(loginUrl)}>ورود به حساب نکسورا</a></div>;break;
  case 'search':{title='جست‌وجوی خدمات';const hits=s.searchResults;body=<><label htmlFor="searchInput">نام خدمت</label><input type="search" id="searchInput" placeholder="مثلاً کاشت ناخن" value={s.query} onChange={e=>s.setQuery(e.target.value)} ref={s.searchInput}/><div className="dialog-list" id="searchResults">{hits.length?hits.map(x=><button key={x.id} type="button" data-search-result={x.id} onClick={()=>s.selectResult(x.id)}>{x.name}</button>):<p>نتیجه‌ای پیدا نشد.</p>}</div></>;break;}
  case 'later':title='مراجعه در زمان دیگر';body=<><p>اگر هنوز زمان مراجعه را نمی‌دانید، می‌توانید ساعت را فعلاً بدون انتخاب بگذارید.</p><div className="dialog-list"><button id="clearTime" onClick={s.deferSlot}>زمان را بعداً انتخاب می‌کنم</button></div></>;break;
  case 'deposit':title='بیعانه رزرو';body=<p>بیعانهٔ این انتخاب {money(s.deposit)} است و از مبلغ نهایی کسر می‌شود.</p>;break;
  case 'pay':title='پیش‌نمایش تأیید نوبت';body=<><p><strong>خدمات:</strong> {s.current.map(x=>x.name).join('، ')}</p><p><strong>متخصص:</strong> {staff.find(x=>x.id===s.specialist)?.name}</p><p><strong>ساعت:</strong> {s.slot===null?'':slots[s.slot]}</p><p><strong>مبلغ کل:</strong> {money(s.total)}</p><p><strong>بیعانه:</strong> {money(s.deposit)}</p><p>این صفحه فقط پیش‌نمایش رزرو است؛ نوبتی ثبت نمی‌شود و مبلغی دریافت نمی‌شود.</p><div className="dialog-list"><a href={s.hrefFor(liveBookingUrl)}>انتخاب خدمات در سامانهٔ رزرو نکسورا</a></div></>;break;
 }
 const titleId=s.booking?'dialogTitle':'panel-title';
 return <dialog className={s.booking?'dialog':undefined} id={s.booking?'dialog':'panel'} aria-labelledby={titleId} ref={s.dialog} onClick={s.onDialogClick} onClose={s.onDialogClose}><form method="dialog"><button className={s.booking?'icon-btn close':'icon-button close'} aria-label={s.booking?'بستن پنجره':'بستن'}>{s.booking?<Icon name="close"/>:<svg aria-hidden="true"><use href="#i-close"/></svg>}</button></form><h2 id={titleId}>{title}</h2><div id={s.booking?'dialogBody':'panel-body'}>{body}</div></dialog>;
}
