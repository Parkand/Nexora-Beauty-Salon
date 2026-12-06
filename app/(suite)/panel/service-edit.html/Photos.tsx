'use client';
import {useState,useEffect} from 'react';import {Art} from './Art';
export function Thumb({branch,parts,name}:{branch:string;parts:string[];name:string}){const url='/api/catalog-photo?'+new URLSearchParams({b:branch,k:JSON.stringify(parts)});const [loaded,setLoaded]=useState('');
  useEffect(()=>{
    let active=true;
    const image=new Image();
    image.onload=()=>{if(active)setLoaded(url)};
    image.onerror=()=>{if(active)setLoaded('')};
    image.src=url;
    return ()=>{active=false;image.onload=null;image.onerror=null};
  },[url]);
  return loaded===url?<img alt={name} width="62" height="56" style={{borderRadius:12,objectFit:'cover'}} src={url} onError={()=>setLoaded('')}/>:<Art name={name}/>}
export function PhotoField({name,branch,parts}:{name:string;branch?:string;parts?:string[]}){const [remove,toggle]=useState(false),[url,set]=useState('');useEffect(()=>()=>{if(url)URL.revokeObjectURL(url)},[url]);return <fieldset style={{border:'1px solid var(--stroke)',borderRadius:14,padding:'1rem',marginBlock:'1rem'}}><legend>تصویر (اختیاری)</legend>{remove?<Art name={name}/>:url?<img alt="پیش‌نمایش تصویر انتخابی" width="80" height="80" style={{objectFit:'cover',borderRadius:12}} src={url}/>:branch&&parts?<Thumb branch={branch} parts={parts} name={name}/>:<Art name={name}/>}{parts&&<label><input type="checkbox" name="removePhoto" value="1" checked={remove} onChange={e=>{toggle(e.target.checked);set('')}}/> حذف تصویر هنگام ذخیره</label>}<label>انتخاب عکس<input key={String(remove)} disabled={remove} type="file" name="photo" accept="image/png,image/jpeg,image/webp" onChange={e=>{const el=e.currentTarget,f=el.files?.[0];el.setCustomValidity(f&&f.size>700*1024?'حداکثر حجم تصویر ۷۰۰ کیلوبایت است.':'');el.reportValidity();set(f&&el.validity.valid?URL.createObjectURL(f):'')}}/></label><small>JPG، PNG یا WebP تا ۷۰۰ کیلوبایت. بدون عکس، تصویر جایگزین نمایش داده می‌شود.</small></fieldset>}
