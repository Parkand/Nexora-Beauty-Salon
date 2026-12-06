import 'server-only';
import {createHash,randomUUID} from 'node:crypto';
import {mkdir,writeFile,rename,rm,readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createRequire} from 'node:module';
const dir=()=>"F:\\Nexora Beauty Salon\\catalog-media-v1";
function file(branch:string,key:string){return join(dir(),createHash('sha256').update(JSON.stringify([branch,key])).digest('hex')+'.webp')}
export async function photo(branch:string,key:string){try{return await readFile(file(branch,key))}catch(e){if((e as NodeJS.ErrnoException).code==='ENOENT')return null;throw e}}
export async function movePhoto(branch:string,from:string[],to:string[]){if(JSON.stringify(from)===JSON.stringify(to))return;try{await rename(file(branch,JSON.stringify(from)),file(branch,JSON.stringify(to)))}catch(e){if((e as NodeJS.ErrnoException).code!=='ENOENT')throw e}}
export async function storePhoto(f:FormData,branch:string,key:string){if(f.get('removePhoto')==='1'){await rm(file(branch,key),{force:true});return}const image=f.get('photo');if(!image||typeof image==='string'||!image.size)return;if(image.size>700*1024)throw Error('invalid');const buf=Buffer.from(await image.arrayBuffer());const sharp=createRequire(join(process.cwd(),'package.json'))('sharp');const decoder=sharp(buf,{limitInputPixels:16000000});const meta=await decoder.metadata();if(!['png','webp','jpeg'].includes(meta.format)||meta.pages>1)throw Error('invalid');const data=await decoder.rotate().resize(384,384,{fit:'cover'}).webp({quality:82}).toBuffer();await mkdir(dir(),{recursive:true});const dest=file(branch,key),tmp=dest+'.'+randomUUID();try{await writeFile(tmp,data,{flag:'wx'});await rename(tmp,dest)}finally{await rm(tmp,{force:true})}}
