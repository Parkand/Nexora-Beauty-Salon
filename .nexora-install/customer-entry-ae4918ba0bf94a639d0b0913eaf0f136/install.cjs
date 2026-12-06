const fs=require('node:fs'),p=require('node:path'),{parse}=require('./parser.cjs');
const root='F:\\Nexora Beauty Salon', url=['/panel/service-login.html','/customer/login.html'],labels=['ورود به پنل مدیریت','ورود به وب‌اپ مشتری'];
const norm=s=>s.replace(/[\s\u200c\u200f]+/g,' ').trim();
function text(n){if(!n)return '';if(['StringLiteral','JSXText'].includes(n.type))return n.value;if(n.type==='JSXExpressionContainer')return text(n.expression);return (n.children||[]).map(text).join(' ')}
function attr(node,key){
 const attributes=node.openingElement.attributes;
 const direct=attributes.find(item=>item.name?.name===key);
 if(direct)return direct.value;
 const props=attributes.find(item=>item.name?.name==='attrs')?.value?.expression;
 return props?.properties?.find(item=>(item.key?.value??item.key?.name)===key)?.value;
}
function isLink(node){
 const name=node.openingElement.name.name;
 return ['a','Link','ReferenceLink'].includes(name) ||
   (name==='SuiteNode' && text(attr(node,'tag'))==='a' && text(attr(node,'kind'))==='link');
}
function scan(s){const hits=[];function walk(n){if(!n||typeof n!=='object')return;if(n.type==='JSXElement'){const els=n.children.filter(c=>c.type==='JSXElement');const links=els.filter(isLink);let book=links.filter(c=>norm(text(c))==='شروع رزرو آنلاین'),consult=links.filter(c=>norm(text(c))==='مشاوره');if(book.length===1&&consult.length===1)hits.push({consult:consult[0],links});}for(const v of Object.values(n))if(Array.isArray(v))v.forEach(walk);else if(v&&typeof v==='object')walk(v)}walk(parse(s,{sourceType:'module',plugins:['jsx','typescript']}));return hits}
function patch(s){let h=scan(s);if(h.length!==1)throw Error('Expected one booking + consultation link group, found '+h.length+'; stopped.');const {consult,links}=h[0];const counts=url.map((u,i)=>links.filter(c=>text(attr(c,'href'))===u&&norm(text(c))===norm(labels[i])).length);if(counts.every(c=>c===1))return s;if(links.some(c=>url.includes(text(attr(c,'href')))||labels.map(norm).includes(norm(text(c)))))throw Error('Partial or conflicting login links; stopped.');const cls=text(attr(consult,'className'))||'btn';const html=url.map((u,i)=>`<a href="${u}" className={${JSON.stringify(cls)}}>{${JSON.stringify(labels[i])}}</a>`).join('');let out=s.slice(0,consult.end)+html+s.slice(consult.end);if(scan(out).length!==1)throw Error('Verification failed');return out}
if(process.argv[2]==='--test'){const s='const x=<div><a href="/b">{"شروع رزرو آنلاین"}<i/></a><a className={"btn"}>مشاوره</a></div>';const a=require('node:assert/strict');let t=patch(s);a.notEqual(t,s);a.equal(patch(t),t);a.throws(()=>patch('const x=<div/>'));console.log('OK')}else{if(process.platform!=='win32'||process.cwd().toLowerCase()!==root.toLowerCase())throw Error('Run only at '+root);const f=p.join(root,'app','(customer)','customer','index.html','page.tsx');if(fs.realpathSync.native(f).toLowerCase()!==f.toLowerCase())throw Error('Unexpected path');let s=fs.readFileSync(f,'utf8'),t=patch(s);if(t===s)console.log('Already installed');else{const backup=f+'.'+Date.now()+'.bak';fs.copyFileSync(f,backup,fs.constants.COPYFILE_EXCL);console.log('Backup: '+backup);const tmp=backup+'.tmp';fs.writeFileSync(tmp,t,{flag:'wx'});fs.renameSync(tmp,f);console.log('Updated: '+f)}}
