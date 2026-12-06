'use client';
import {useEffect} from 'react';
const photos: Record<string,string>={'رنگ و بالیاژ':'hair','کاشت ناخن':'nails','میکاپ روزانه':'makeup'};
const norm=(s:string)=>s.replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[\s\u200c]+/g,' ').trim();
export default function CustomerCardPhotos(){useEffect(()=>{
 function apply(){if(!/^\/customer\/index\.html\/?$/.test(location.pathname))return;
 const all=Array.from(document.querySelectorAll('main *,body h1,body h2,body h3,body h4,body h5,body div,body span,body strong'));
 const title=all.find(el=>el.childElementCount===0 && norm(el.textContent||'')==='خدمات محبوب سالن'); if(!title)return;
 let group=title.parentElement;while(group && !Object.keys(photos).every(k=>norm(group!.textContent||'').includes(k)))group=group.parentElement;
 if(!group)return;
 for(const el of group.querySelectorAll('*')){if(el.childElementCount)continue;const key=photos[norm(el.textContent||'')];if(!key)continue;let box=el.parentElement;while(box && box!==group){const imgs=box.querySelectorAll('img');if(imgs.length>1)break;if(imgs.length===1){const img=imgs[0],src='/nx-customer-cards-final/'+key+'.webp';if(img.getAttribute('src')!==src){img.removeAttribute('srcset');img.src=src;}img.style.objectFit='cover';img.style.objectPosition=key==='hair'?'50% 40%':'50% 44%';break;}box=box.parentElement;}}}
 apply();const ob=new MutationObserver(apply);ob.observe(document.body,{childList:true,subtree:true});return ()=>ob.disconnect();},[]);return null;}
