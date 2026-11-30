import postgres from 'postgres';
import { randomBytes, scryptSync } from 'node:crypto';
const [kind, key, user] = process.argv.slice(2);
const uuid = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
const demo = /^(cashier1|cashier2|staff3|disabled4|customer[1-9][0-9]?)$/;
if(!['account','demo','revoke'].includes(kind) || !/^[a-z0-9][a-z0-9_.-]{2,63}$/.test(user ?? '') || (kind==='demo' ? !demo.test(key ?? '') : !uuid.test(key ?? ''))) { console.error('Invalid account arguments'); process.exit(2); }
const chunks=[];
for await(const chunk of process.stdin) chunks.push(chunk);
const password=Buffer.concat(chunks).toString('utf8').replace(/\r?\n$/,'');
const endpoint=process.env.NEXORA_ADMIN_DATABASE_URL;
if(!endpoint || (kind!=='revoke' && (Buffer.byteLength(password)<12 || Buffer.byteLength(password)>256))){ console.error('Missing endpoint or password length is outside 12-256 bytes.'); process.exit(2); }
const sql=postgres(endpoint,{max:1,connect_timeout:5});
try {
 await sql.begin(async tx=>{
  const [target]=await tx`select current_database() as db,current_user as usr`;
  if(target.db!=='nexora_beauty_salon' || target.usr==='nexora_beauty_app') throw Error();
  let account=key;
  if(kind==='demo') {
   const customer=key.startsWith('customer');
   const n=Number(key.match(/[0-9]+$/)[0]);
   const fixture=`nexora-local-demo-v1:${customer?'customer-account':'staff-account'}:${n}`;
   const [demoAccount]=await tx`select (row_key->>'id')::uuid as id from nexora_meta.seed_rows where version='nexora-local-demo-v1' and relation_name='user_accounts' and (row_key->>'id')::uuid=md5(${fixture})::uuid`;
   if(!demoAccount) throw Error();
   account=demoAccount.id;
  }
  await tx`delete from salon.local_sessions where account_id=${account}`;
  if(kind==='revoke') {
   const removed=await tx`delete from salon.local_credentials where account_id=${account} and username=${user}`;
   if(removed.count!==1) throw Error();
  } else {
   const salt=randomBytes(16);
   const hash=salt.toString('hex')+':'+scryptSync(password,salt,64).toString('hex');
   const affected=await tx`insert into salon.local_credentials(account_id,username,password_digest) values (${account},${user},${hash}) on conflict(account_id) do update set password_digest=excluded.password_digest where salon.local_credentials.username=excluded.username`;
   if(affected.count!==1) throw Error();
  }
 });
 console.log('Account operation committed; prior sessions revoked.');
} catch { console.error('Account operation refused or failed. Check account ID, username, permissions and migration. No credentials printed.'); process.exitCode=1; }
finally { await sql.end({timeout:2}); }
