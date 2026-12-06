'use client';
import {useEffect,useRef,useState} from 'react';
const key='nexora-palette';
export default function PaletteSettings(){
 const dialog=useRef<HTMLDialogElement>(null);
 const [palette,setPalette]=useState('gold'),[dark,setDark]=useState(false);
 useEffect(()=>{const root=document.documentElement;
 const sync=()=>{setPalette(root.dataset.palette==='cherry'?'cherry':'gold');setDark(root.dataset.theme==='dark')};
 const storage=(e:StorageEvent)=>{if(e.key===key||e.key===null)root.dataset.palette=e.newValue==='cherry'?'cherry':'gold'};
 sync(); const obs=new MutationObserver(sync);obs.observe(root,{attributes:true,attributeFilter:['data-palette','data-theme']});window.addEventListener('storage',storage);return()=>{obs.disconnect();window.removeEventListener('storage',storage)}},[]);
 function choose(p:string){document.documentElement.dataset.palette=p;setPalette(p);try{localStorage.setItem(key,p)}catch{}}
 return <><button className="nx-pal-open" type="button" aria-label="تنظیمات ظاهر" title="تنظیمات ظاهر" aria-haspopup="dialog" onClick={()=>dialog.current?.showModal()}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 7h7m5 0h6M3 17h12m5 0h1"/><circle cx="12.5" cy="7" r="2.5"/><circle cx="17.5" cy="17" r="2.5"/></svg></button>
 <dialog ref={dialog} className="nx-pal" dir="rtl" aria-labelledby="nx-pal-title"><h2 id="nx-pal-title">تنظیمات ظاهر</h2><fieldset><legend>پالت رنگ</legend>{[['gold','طلایی'],['cherry','آلبالویی و صورتی چرک']].map(([p,label])=><label key={p}><input type="radio" name="nx-palette" checked={palette===p} onChange={()=>choose(p)}/><i aria-hidden="true" style={{background:p==='gold'?'linear-gradient(120deg,#86542f,#e3be89)':'linear-gradient(120deg,#772842,#c795a4)'}}/>{label}</label>)}</fieldset><fieldset><legend>حالت نمایش</legend>{[['light','☀','روشن'],['dark','☾','تیره']].map(([m,icon,label])=><label key={m} title={label}><input type="radio" name="nx-mode" aria-label={label} checked={dark===(m==='dark')} onChange={()=>window.dispatchEvent(new CustomEvent('nx-palette-mode',{detail:m}))}/><b aria-hidden="true">{icon}</b></label>)}</fieldset><button type="button" onClick={()=>dialog.current?.close()}>بستن</button></dialog></>;
}
