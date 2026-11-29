import assert from 'node:assert/strict';
import {readFileSync,mkdirSync,writeFileSync} from 'node:fs';
import {spawn} from 'node:child_process';
const [browser, original, next, out] = process.argv.slice(2);
const manifest = JSON.parse(readFileSync(new URL('../routes.json',import.meta.url),'utf8'));
const selectedRoutes=process.env.ROUTES?.split(',');
const cases=selectedRoutes?manifest.filter(x=>selectedRoutes.includes(x.route)):process.env.FULL==='1'?manifest:manifest.filter(x=>['/','/panel/index.html','/panel/appointments.html','/panel/calendar.html','/customer/index.html','/customer/choose-staff.html','/customer/checkout.html','/reference-ui/index.html','/reference-ui/booking/index.html'].includes(x.route));
mkdirSync(out,{recursive:true});
const port=process.env.CDP_PORT||'9234';
const ps=spawn(browser,['--no-sandbox','--disable-gpu','--hide-scrollbars',`--remote-debugging-port=${port}`,`--user-data-dir=${out}/profile`,'about:blank'],{stdio:['ignore','ignore','pipe']});
let launchError='';ps.stderr.on('data',chunk=>{launchError=(launchError+chunk).slice(-3000);});ps.on('error',error=>{launchError=String(error);});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
try {
 let target;
 for(let i=0;i<180&&!target&&ps.exitCode===null;i++){await sleep(150);try{target=(await (await fetch(`http://127.0.0.1:${port}/json/list`,{signal:AbortSignal.timeout(1200)})).json()).find(p=>p.type==='page')}catch{}}
 assert.ok(target,`Chromium CDP unavailable on port ${port}. ${launchError}`);
 const ws=new WebSocket(target.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
 let id=0;const pending=new Map(),errors=[];let capture=false;
 ws.onmessage=e=>{const d=JSON.parse(e.data);if(d.id){const [r,j]=pending.get(d.id);pending.delete(d.id);d.error?j(d.error):r(d.result);}else if(capture&&(d.method==='Runtime.exceptionThrown'||(d.method==='Runtime.consoleAPICalled'&&d.params.type==='error'))){errors.push(d.params.exceptionDetails?.exception?.description??d.params.args?.map(x=>x.value||x.description).join(' '));}};
 const call=(method,params={})=>new Promise((r,j)=>{pending.set(++id,[r,j]);ws.send(JSON.stringify({id,method,params}));});
 const val=async(expression)=>{const p=await call('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});if(p.exceptionDetails)throw Error(p.exceptionDetails.exception?.description||expression);return p.result.value;};
 const nav=async(url)=>{capture=url.startsWith(next);const nav=await call('Page.navigate',{url});assert.ok(!nav.errorText,url+': '+nav.errorText);for(let i=0;i<90;i++){try{if(await val(`document.readyState==='complete' && location.href===${JSON.stringify(url)}`)){await val(`Promise.all([document.fonts.ready,...Array.from(document.images,i=>i.complete?Promise.resolve():i.decode().catch(()=>{}))]).then(()=>true)`);return;}}catch{}await sleep(20);}throw Error('Did not load: '+url);};
 const click=async(sel)=>{await val(`document.querySelector(${JSON.stringify(sel)}).click()`);await sleep(35);};
 const go=async(sel)=>nav(await val(`document.querySelector(${JSON.stringify(sel)}).href`));
 await call('Runtime.enable');await call('Page.enable');
 const dims=(width,height)=>call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<600});
 const screens=(process.env.NO_VISUAL==='1'?[]:[[1380,910],[390,844]]).filter(([width])=>!process.env.WIDTH||width===Number(process.env.WIDTH));
 const themes=['light','dark'].filter(theme=>!process.env.THEME||theme===process.env.THEME);
 let n=0;
 for(const [w,h] of screens) { await dims(w,h); for(const theme of themes) for(const p of cases){
  for(const [base,route,label] of [[original,'/'+p.original,'html'],[next,p.route,'react']]){
   await nav(base+route+'?theme='+theme);
   assert.equal(await val('document.documentElement.dataset.theme'),theme,route);
   const paths=await val(`[...document.querySelectorAll('a[href]')].map(a=>a.getAttribute('href')).filter(h=>!h.startsWith('#')).map(h=>new URL(h,location.href).pathname.replace(${JSON.stringify(new URL(base).pathname.replace(/\/$/,''))},''))`);
   if(label==='react') for(const path of paths) assert.ok(path==='/index.html'||manifest.some(m=>m.route===path),route+': '+path);
   await val(`(async()=>{const stage=document.querySelector('.exact .stage');if(stage){const url=getComputedStyle(stage).backgroundImage.match(/url\\("?([^"\\)]+)"?\\)/)?.[1];if(url){const image=new Image();image.src=url;await image.decode();}}await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));return true;})()`);
   const data=(await call('Page.captureScreenshot',{format:'png',captureBeyondViewport:false,optimizeForSpeed:true})).data;
   writeFileSync(`${out}/${n}-${label}.png`,Buffer.from(data,'base64'));
  }
  writeFileSync(`${out}/${n}.txt`,`${p.route} ${w}x${h} ${theme}`);n++;
 } console.log('Visual pairs completed:',n); }
 if(process.env.VISUAL_ONLY==='1')assert.deepEqual(errors,[]);
 else {
 await dims(1380,910);
 const move=async(path)=>{await nav(next+path);await sleep(180);};
 await move('/panel/index.html?theme=light');await click('[data-toggle-theme]');assert.equal(await val('document.documentElement.dataset.theme'),'dark');assert.match(await val(`document.querySelector('.side a[href*="calendar"]').href`),/theme=dark/);
 await move('/panel/calendar.html?theme=dark');await click('[data-view=week]');assert.equal(await val(`document.querySelector('[data-calendar=week]').hidden`),false);assert.equal(await val(`document.querySelector('[data-calendar=day]').hidden`),true);
 await move('/panel/appointments.html?theme=light');await val(`(()=>{const el=document.querySelector('[data-search]');Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(el,'NX-1043');el.dispatchEvent(new Event('input',{bubbles:true}));})()`);assert.equal(await val(`document.querySelectorAll('tbody tr:not([hidden])').length`),1);
 await move('/panel/appointment-new.html');await click('button[type=submit]');assert.match(await val(`document.querySelector('[role=status]').textContent`),/ذخیره یا ارسال نشد/);
 await move('/customer/catalog.html?theme=dark');await go('a.cardlink[href*="service=1"]');await go('[data-next]');assert.equal(await val(`document.querySelector('[data-flow] input:checked').value`),'1');await go('[data-next]');await go('[data-next]');assert.equal(await val(`document.querySelector('[data-price=deposit]').textContent`),'۲۱۵٬۰۰۰ تومان');await go('[data-checkout-action]');assert.match(await val(`document.querySelector('[data-picked=staff]').textContent`),/سارا/);
 await move('/customer/catalog.html?theme=light');await go('a.cardlink[href*="service=3"]');assert.equal(await val(`document.querySelectorAll('[data-flow] input:enabled').length`),1);await go('[data-next]');await go('[data-next]');assert.equal(await val(`document.querySelector('[data-flow] input:checked').value`),'4');await go('[data-next]');assert.match(await val(`document.querySelector('[data-checkout-action]').href`),/consult\.html/);
 await move('/reference-ui/index.html?theme=dark');await click('[data-panel=hair]');assert.equal(await val('document.querySelector("#panel[open] h2").textContent'),'رنگ مو');await click('#panel button.close');assert.equal(await val('document.querySelector("#panel").open'),false);await go('.header-book');assert.ok(await val('location.search.includes("dark")'));
 await move('/reference-ui/booking/index.html?theme=light');assert.ok(await val('document.querySelector("#frame").classList.contains("exact")'));await click('#menu');await click('#toggleView');assert.ok(await val('!document.querySelector("#frame").classList.contains("exact")'));await click('[data-remove=hair]');assert.equal(await val(`document.querySelector('.total.final span:last-child').textContent`),'۳٬۴۰۰٬۰۰۰ تومان');await click('[data-staff=mahsa]');await click('[data-slot="3"]');await click('#pay');assert.match(await val('document.querySelector("#dialogBody").textContent'),/مهسا کریمی.*۱۰:۳۰/);await click('#dialog .close');await click('#later');await click('#clearTime');assert.equal(await val('document.querySelector("#pay").disabled'),true);await click('#search');await val(`(()=>{const el=document.querySelector('#searchInput');Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(el,'ناخن');el.dispatchEvent(new Event('input',{bubbles:true}));})()`);assert.equal(await val('document.querySelectorAll("[data-search-result]").length'),1);await click('[data-search-result=nails]');assert.equal(await val('document.querySelector("#dialog").open'),false);
 assert.deepEqual(errors,[]);console.log('PASS: theme, calendar, search, demo forms, customer checkout and consultation, reference dialogs and booking, no browser errors.');
 }
 ws.close();
} finally {ps.kill();}
