'use client';

import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from 'react';
import { useAppearance, withQuery } from './appearance';
import { services, money } from './reference-data';

export function useReferencePage(booking:boolean){
 const appearance=useAppearance(true);
 const [panel,setPanel]=useState(''), [editable,setEditable]=useState(false), [desktop,setDesktop]=useState(false), [query,setQuery]=useState('');
 const [selection,setSelection]=useState(()=>new Set(services.map(x=>x.id))), [highlight,setHighlight]=useState<string|null>('nails'), [specialist,setSpecialist]=useState('sara'),[slot,setSlot]=useState<number|null>(1),[notice,setNotice]=useState('');
 const dialog=useRef<HTMLDialogElement>(null), trigger=useRef<HTMLElement>(null), searchInput=useRef<HTMLInputElement>(null), timer=useRef<ReturnType<typeof setTimeout>|undefined>(undefined);
 const current=services.filter(x=>selection.has(x.id)), subtotal=current.reduce((a,s)=>a+s.price,0), discount=current.length===3?400000:0, total=subtotal-discount, deposit=Math.min(total,500000);
 useLayoutEffect(()=>{if(!booking)return;const media=matchMedia('(min-width: 901px)');const update=()=>setDesktop(media.matches);update();setEditable(new URLSearchParams(location.search).get('view')==='editable'||location.hash==='#editable');media.addEventListener('change',update);return()=>media.removeEventListener('change',update);},[booking]);
 useLayoutEffect(()=>{if(panel&&!dialog.current?.open)dialog.current?.showModal();if(panel==='search')searchInput.current?.focus();},[panel]);
 useEffect(()=>()=>clearTimeout(timer.current),[]);
 function announce(text:string){setNotice(text);clearTimeout(timer.current);timer.current=setTimeout(()=>setNotice(''),2450);}
 function open(name:string, source?:HTMLElement){if(!dialog.current?.open)trigger.current=source??null;if(name==='search')setQuery('');setPanel(name);}
 function close(){dialog.current?.close();}
 function focus(type:string,id:string|number){document.querySelector<HTMLElement>(`[data-${type}="${id}"]`)?.focus({preventScroll:true});}
 function navigate(name:string){if(name==='services'){close();document.getElementById('services')?.scrollIntoView({block:'nearest'});focus('service','hair');}else open(name);}
 function selectService(id:string,remove=false){const next=new Set(selection);if(remove||next.has(id)){next.delete(id);if(highlight===id)setHighlight(null);}else{next.add(id);setHighlight(id);}setSelection(next);focus('service',id);const sum=services.filter(s=>next.has(s.id)).reduce((a,s)=>a+s.price,0)-(next.size===3?400000:0);announce('مبلغ قابل پرداخت: '+money(sum));}
 function selectResult(id:string){close();document.getElementById('services')?.scrollIntoView({block:'nearest'});if(!selection.has(id))selectService(id);else{setHighlight(id);focus('service',id);}}
 function hrefFor(href:string){return !href.startsWith('#')?withQuery(href,p=>{if(appearance.manual)p.set('theme',appearance.manual);else p.delete('theme');}):href;}
 function backToSpecialists(){document.getElementById('specialists')?.scrollIntoView({block:'nearest'});focus('staff',specialist);}
 function chooseSpecialist(id:string){setSpecialist(id);focus('staff',id);}
 function chooseSlot(index:number){setSlot(index);focus('slot',index);}
 function deferSlot(){setSlot(null);close();announce('زمان مراجعه انتخاب نشده است.');}
 function toggleEditable(){setEditable(!editable);close();}
 function onDialogClose(){setPanel('');if(!booking)trigger.current?.focus({preventScroll:true});}
 function onDialogClick(e:MouseEvent<HTMLDialogElement>){if(booking||e.target!==e.currentTarget)return;const b=e.currentTarget.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)close();}
 const normalize=(text:string)=>text.trim().replace(/ي/g,'ی').replace(/ك/g,'ک');
 const searchResults=services.filter(x=>normalize(x.name+' '+x.desc).includes(normalize(query)));
 return {backToSpecialists,chooseSpecialist,chooseSlot,deferSlot,toggleEditable,onDialogClose,onDialogClick,searchResults,booking,appearance,panel,setPanel,editable,setEditable,desktop,query,setQuery,selection,highlight,specialist,setSpecialist,slot,setSlot,notice,announce,dialog,trigger,searchInput,current,subtotal,discount,total,deposit,open,close,focus,navigate,selectService,selectResult,hrefFor};
}
