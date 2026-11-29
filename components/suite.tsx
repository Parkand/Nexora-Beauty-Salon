'use client';

import { createContext, createElement, useContext, useState, type ReactNode, type ChangeEvent, type FormEvent } from 'react';
import { useAppearance, withQuery } from './appearance';

export const flowKeys = ['service','branch','staff','time'] as const;
export type FlowKey = typeof flowKeys[number];
type Picks = Partial<Record<FlowKey,string>>;
const choices: Record<FlowKey,string[]> = {
  service:['رنگ و بالیاژ','کاشت ناخن','میکاپ روزانه','پیرایش دامادی'],
  branch:['شعبهٔ مرکزی','شعبهٔ غرب'],
  staff:['نیلوفر رضایی','سارا محمدی','مهسا کریمی','اولین متخصص آزاد','آرمان راد'],
  time:['شنبه ۷ آذر · ۱۰:۳۰','شنبه ۷ آذر · ۱۱:۲۰','یکشنبه ۸ آذر · ۱۶:۰۰','دوشنبه ۹ آذر · ۱۷:۰۰','شنبه ۷ آذر · ۱۷:۰۰'],
};
const normalize = (s:string) => s.normalize('NFKC').trim().toLowerCase().replace(/[يى]/g,'ی').replace(/ك/g,'ک').replace(/[۰-۹]/g,c=>String('۰۱۲۳۴۵۶۷۸۹'.indexOf(c))).replace(/[٠-٩]/g,c=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(c)));
const fa = (n:number)=>n.toLocaleString('fa-IR');
function parsePicks(search: string) {
  const query = new URLSearchParams(search), values: Picks = {};
  for (const k of flowKeys) {
    const n=query.get(k);
    if (n===null || !/^\d$/.test(n) || !choices[k][Number(n)]) break;
    values[k]=n;
  }
  return values;
}
function allowed(k: FlowKey | undefined, n:string, picked:Picks) {
  if(k==='branch') return picked.service!=='3'||n==='0';
  if(k==='staff'){
    if(picked.service==='3') return ['4','3'].includes(n);
    if(n==='4') return false;
    if(n==='3') return true;
    if(picked.service==='1') return n==='1';
    if(picked.service==='2') return false;
    return picked.branch==='1'?n==='2':n==='0';
  }
  if(k==='time') return picked.service==='3'?n==='4':picked.branch==='1'?n==='3':['0','1','2'].includes(n);
  return true;
}
type Row = {text:string;status:string};
function useUI(flow: FlowKey | undefined, rows: Row[]) {
  const appearance=useAppearance();
  const selected=parsePicks(appearance.search);
  const [query,setQuery]=useState(''), [filter,setFilter]=useState(''), [view,setView]=useState('day'), [message,setMessage]=useState(''), [chosen,setChosen]=useState<string>();
  const match=(row: Row)=>normalize(row.text).includes(normalize(query)) && (!filter||filter===row.status);
  const active=flow?[chosen,selected[flow],...choices[flow].map((_,i)=>String(i))].find(n=>n!==undefined && allowed(flow,n,selected)):undefined;
  function hrefFor(href: string, carry=false, next=false) {
    let pick: Picks = selected;
    if(next&&flow){
      pick={};
      for(const k of flowKeys.slice(0,flowKeys.indexOf(flow))) pick[k]=selected[k]??'0';
      if(active!==undefined)pick[flow]=active;
    }
    return withQuery(href,p=>{
      if (carry || next) for(const k of flowKeys) {const n=pick[k]; if(n!==undefined)p.set(k,n); else p.delete(k);}
      if (appearance.manual) p.set('theme',appearance.manual); else p.delete('theme');
    });
  }
  return {appearance,flow,selected,active,query,setQuery,filter,setFilter,view,setView,message,setMessage,setChosen,match,count:rows.filter(match).length,hrefFor};
}
const Context=createContext<ReturnType<typeof useUI>|null>(null);
export function SuitePage({children,flow,rows=[]}:{children:ReactNode;flow?:FlowKey;rows?:Row[]}){
  const state=useUI(flow,rows);
  return <Context.Provider value={state}>{children}</Context.Provider>;
}

type Kind = 'theme'|'theme-word'|'link'|'checkout'|'choice'|'pick'|'selected'|'price'|'day'|'view'|'query'|'filter'|'row'|'count'|'form'|'message';
export function SuiteNode({tag,kind,attrs={},detail,children}:{tag:string;kind:Kind;attrs?:Record<string,string|number|boolean>;detail?:string;children?:ReactNode}) {
  const s=useContext(Context)!;
  const a:Record<string,unknown>={...attrs};
  let content=children;
  switch(kind){
    case 'theme':
      if(s.appearance.ready){a['aria-pressed']=s.appearance.mode==='dark'?'true':'false';a['aria-label']=s.appearance.mode==='dark'?'تغییر به تم روشن':'تغییر به تم تیره';}
      a.onClick=s.appearance.toggle;
      break;
    case 'theme-word': if(s.appearance.ready)content=s.appearance.mode==='dark'?'تم روشن':'تم تیره'; break;
    case 'link': a.href=s.hrefFor(String(a.href),'data-carry' in a,'data-next' in a);break;
    case 'checkout': {
      if(!s.appearance.ready)break;
      const consult=s.selected.service==='3', complete=Object.keys(s.selected).length===4;
      const target='/customer/'+(consult?'consult.html':complete?'booking-done.html':'catalog.html');
      a.href=s.hrefFor(target,complete&&!consult);
      content=consult?'نمای درخواست مشاوره':complete?'نمایش رسید نمونه':'شروع انتخاب خدمات';
      break;
    }
    case 'choice': if(s.appearance.ready)a.hidden=!allowed(s.flow,detail??'',s.selected);break;
    case 'pick': {
      const n=String(a.value);delete a.defaultChecked;
      a.checked=s.appearance.ready?s.active===n:attrs.defaultChecked===true;
      a.disabled=s.appearance.ready&&!allowed(s.flow,n,s.selected);
      a.onChange=()=>s.setChosen(n);
      break;
    }
    case 'selected': if(s.appearance.ready){const k=String(a['data-picked']) as FlowKey;content=choices[k][Number(s.selected[k])]??'انتخاب نشده';}break;
    case 'price': {
      if(!s.appearance.ready)break;
      const price=[1300000,860000,1600000][Number(s.selected.service)];
      const deposit=Math.round(price*.25);
      const mode=String(a['data-price']);
      const n=mode==='total'?price:mode==='deposit'?deposit:price-deposit;
      content=price===undefined?(s.selected.service==='3'?'پس از مشاوره':'—'):fa(n)+' تومان';
      break;
    }
    case 'day':a.hidden=a['data-calendar']!==s.view;break;
    case 'view':a['aria-pressed']=a['data-view']===s.view?'true':'false';a.onClick=()=>s.setView(String(a['data-view']));break;
    case 'query':a.value=s.query;a.onChange=(e:ChangeEvent<HTMLInputElement>)=>s.setQuery(e.currentTarget.value);break;
    case 'filter':a.value=s.filter;a.onChange=(e:ChangeEvent<HTMLSelectElement>)=>s.setFilter(e.currentTarget.value);break;
    case 'row':a.hidden=!s.match({text:detail??'',status:String(a['data-status'])});break;
    case 'count':if(s.appearance.ready)content=s.count?fa(s.count)+' ردیف':'نتیجه‌ای پیدا نشد';break;
    case 'form':a.onSubmit=(e:FormEvent<HTMLFormElement>)=>{e.preventDefault();s.setMessage('فرم در همین صفحه بررسی شد؛ داده‌ای ذخیره یا ارسال نشد.');};a.onReset=()=>s.setMessage('ورودی‌ها به حالت اولیه برگشتند.');break;
    case 'message':if(s.message)content=s.message;break;
  }
  return content==null?createElement(tag,a):createElement(tag,a,content);
}
