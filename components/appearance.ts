'use client';

import { useLayoutEffect, useState } from 'react';

export type Mode = 'light' | 'dark';
const key = 'nexora-theme';
const isMode = (value: string | null): value is Mode => value === 'light' || value === 'dark';

type Appearance = { manual: Mode | null; system: Mode; search: string; hash: string; ready: boolean };
export function useAppearance(reference = false) {
  const [state, update] = useState<Appearance>({manual:null, system:'light', search:'', hash:'', ready:false});
  const mode = state.manual || state.system;
  useLayoutEffect(() => {
    const url = new URL(location.href);
    const media = matchMedia('(prefers-color-scheme: dark)');
    let stored: string | null = null;
    try { stored = localStorage.getItem(key); } catch { /* storage may be unavailable */ }
    const incoming = url.searchParams.get('theme');
    const manual = isMode(incoming) ? incoming : isMode(stored) ? stored : null;
    update({manual,system:media.matches?'dark':'light',search:url.search,hash:url.hash,ready:true});
    const onSystem = () => update(p=>({...p,system:media.matches?'dark':'light'}));
    const onStorage = (event: StorageEvent) => {
      if (reference && event.key === key) update(p=>({...p,manual:isMode(event.newValue)?event.newValue:null}));
    };
    media.addEventListener('change', onSystem);
    window.addEventListener('storage', onStorage);
    return ()=>{media.removeEventListener('change',onSystem);window.removeEventListener('storage',onStorage);};
  }, [reference]);
  useLayoutEffect(()=>{
    if (!state.ready) return;
    document.documentElement.dataset.theme = mode;
    if (reference) document.querySelector('meta[name="theme-color"]')?.setAttribute('content',mode==='dark'?'#151013':'#fbf4ea');
  },[mode,state.ready,reference]);
  useLayoutEffect(()=>{
    const choose=(e:Event)=>{const m=(e as CustomEvent).detail;if((m==='light'||m==='dark') && m!==mode)toggle()};
    window.addEventListener('nx-palette-mode',choose);return ()=>window.removeEventListener('nx-palette-mode',choose);
  },[mode]);
  function toggle() {
    const manual = mode==='dark'?'light':'dark';
    try { localStorage.setItem(key,manual); } catch { /* URL still carries the choice */ }
    const url = new URL(location.href);
    url.searchParams.set('theme',manual);
    try { history.replaceState(history.state,'',url); } catch { /* React state still updates */ }
    update(p=>({...p,manual}));
  }
  return {...state,mode,toggle};
}

export function withQuery(href: string, update: (p: URLSearchParams)=>void) {
  const [path,hash] = href.split('#',2);
  const [base,search] = path.split('?',2);
  const query = new URLSearchParams(search);
  update(query);
  return base+(query.size?'?'+query.toString():'')+(hash?'#'+hash:'');
}
