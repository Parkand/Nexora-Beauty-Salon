'use server';

import { serviceOrigin } from './service-config';
import { randomUUID } from 'node:crypto';
import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { branchAccess, checkPassword, cookieName, currentToken, db, digest, newToken, session, uuid } from '@/lib/nexora-local';
import { branchSettingsPath, parseMinutes, parseLocale, settingsPermission } from '@/lib/nexora-branch-settings';

const val = (f:FormData,k:string) => typeof f.get(k)==='string' ? String(f.get(k)).trim() : '';
const base = '/panel/pos.html';
const result = (code:string,id='') => redirect(`${base}?result=${code}${id ? `&id=${id}` : ''}`);
class Rejected extends Error {}
function reject(code:string):never { throw new Rejected(code); }
// Deliberately local-only. The framework also enforces matching Origin/Host for actions.
async function localPost() {
  const h = await headers();
  if(h.get('origin') !== 'http://127.0.0.1:3195' || h.get('host') !== '127.0.0.1:3195') throw new Error('Unexpected local origin');
}
export async function saveBranchSettings(f: FormData) {
  await localPost();
  const account = await session();
  if (!account) redirect('/customer/login.html');
  if (!account.staff_id) redirect(branchSettingsPath);

  const branch = val(f, 'branch');
  if (!uuid(branch)) redirect(`${branchSettingsPath}?result=denied`);
  const url = `${branchSettingsPath}?branch=${branch}&result=`;
  const booking = parseMinutes(val(f, 'booking_notice_minutes'));
  const cancellation = parseMinutes(val(f, 'cancellation_minutes'));
  const locale = parseLocale(val(f, 'locale'));
  if (booking === null || cancellation === null || !locale) redirect(`${url}invalid`);

  let outcome = 'unavailable';
  try {
    const sql = db();
    const written = await sql`
      with saved as (
        insert into salon.branch_settings(branch_id,booking_notice_minutes,cancellation_minutes,locale)
        select ${branch}::uuid,${booking}::integer,${cancellation}::integer,${locale}::text
        where ${branch}::uuid in (${branchAccess(sql, account.staff_id, settingsPermission)})
        on conflict (branch_id) do update set
          booking_notice_minutes=excluded.booking_notice_minutes,
          cancellation_minutes=excluded.cancellation_minutes,
          locale=excluded.locale
        returning branch_id,booking_notice_minutes,cancellation_minutes,locale
      )
      insert into salon.audit_events(actor_id,branch_id,action,entity_type,entity_id,details)
      select ${account.id}::uuid,branch_id,'branch_settings_saved','branch_settings',branch_id,
        jsonb_build_object('booking_notice_minutes',booking_notice_minutes,'cancellation_minutes',cancellation_minutes,'locale',locale)
      from saved
    `;
    outcome = written.count === 1 ? 'saved' : 'denied';
  } catch {
    console.error('Branch settings transaction failed');
  }
  redirect(`${url}${outcome}`);
}

async function authenticate(username: string, password: string, old: string | undefined, next: string) {
  return db().begin(async tx=>{
    // A single bounded local throttle prevents username spraying without creating buckets for arbitrary input.
    const [limit]=await tx`insert into salon.login_limits values ('local',1,now()+interval '5 minutes') on conflict (bucket) do update set attempt_count=case when salon.login_limits.window_until<=now() then 1 else least(salon.login_limits.attempt_count+1,101) end,window_until=case when salon.login_limits.window_until<=now() then now()+interval '5 minutes' else salon.login_limits.window_until end returning attempt_count`;
    if(limit.attempt_count>50) return 'throttled';
    const [a]=await tx`select a.id,a.staff_id,c.password_digest from salon.local_credentials c join salon.user_accounts a on a.id=c.account_id left join salon.customers u on u.id=a.customer_id left join salon.staff s on s.id=a.staff_id where c.username=${username} and a.state='active' and coalesce(u.active,s.active,false)`;
    if(!await checkPassword(password,a?.password_digest) || !a) return '';
    if(old && /^[a-f0-9]{64}$/.test(old)) await tx`delete from salon.local_sessions where token_digest=${digest(old)}`;
    await tx`delete from salon.local_sessions where expires_at<=now()`;
    await tx`insert into salon.local_sessions values (${digest(next)},${a.id},now()+interval '8 hours')`;
    if (!a.staff_id) return 'customer';
    const [{ manager }] = await tx`select exists (
      select from salon.staff_branch_roles r
      join salon.role_permissions p on p.role_code=r.role_code
      join salon.branch_staff bs on bs.staff_id=r.staff_id and bs.branch_id=r.branch_id
      join salon.branches b on b.id=r.branch_id
      where r.staff_id=${a.staff_id} and bs.active and b.active and p.permission_code=${settingsPermission}
    ) as manager`;
    return manager ? 'manager' : 'staff';
  });
}

export async function signIn(f:FormData) { return login(f,false); }
export async function signInForServices(f:FormData) { return login(f,true); }
async function login(f:FormData, services:boolean) {
  await serviceOrigin();
  const username = val(f,'username').toLowerCase();
  const password = f.get('password');
  const formPath = services ? '/panel/service-login.html' : '/customer/login.html';
  const failure = `${formPath}?error=credentials`;
  if(!/^[a-z0-9][a-z0-9_.-]{2,63}$/.test(username) || typeof password!=='string' || Buffer.byteLength(password)<12 || Buffer.byteLength(password)>256) redirect(failure);
  const old=await currentToken();
  const next=newToken();
  const who=await authenticate(username,password,old,next).catch(() => {
    console.error('Nexora login: authentication transaction failed');
    return 'unavailable' as const;
  });
  if(who==='unavailable') redirect(`${formPath}?error=unavailable`);
  if(who==='throttled') redirect(`${formPath}?error=throttled`);
  if(!who) redirect(failure);
  (await cookies()).set(cookieName,next,{httpOnly:true,sameSite:'strict',path:'/',maxAge:28800,secure:false});
  redirect(who==='manager' ? (services ? '/panel/service-edit.html' : branchSettingsPath) : who==='staff' ? base : '/customer/my-orders.html');
}
export async function signOut() {
  await serviceOrigin();
  const token=await currentToken();
  if(token && /^[a-f0-9]{64}$/.test(token)) await db()`delete from salon.local_sessions where token_digest=${digest(token)}`;
  (await cookies()).delete(cookieName);
  redirect('/customer/login.html');
}
export async function updateCustomerProfile(f:FormData) {
  await localPost();
  const user = await session();
  if (!user) redirect('/customer/login.html');
  if (!user.customer_id) redirect('/panel/pos.html');
  const profile = '/customer/profile.html';
  const name = val(f, 'full_name');
  const phone = val(f, 'phone_e164')
    .replace(/[۰-۹]/g, digit => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)))
    .replace(/[٠-٩]/g, digit => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)));
  if (!name || name.length > 120 || /[\x00-\x1f\x7f]/.test(name) || (phone && !/^\+[1-9][0-9]{1,14}$/.test(phone))) {
    redirect(`${profile}?result=invalid`);
  }
  let saved = false;
  try {
    const rows = await db()`update salon.customers set full_name=${name}, phone_e164=${phone || null}
      where id=${user.customer_id} and active returning id`;
    saved = rows.length === 1;
  } catch {
    redirect(`${profile}?result=unavailable`);
  }
  redirect(`${profile}?result=${saved ? 'saved' : 'unavailable'}`);
}

export async function savePayment(f:FormData) {
  await localPost();
  const account=await session();
  if(!account) redirect('/customer/login.html');
  if(!account.staff_id) result('denied');
  const id=val(f,'id'), action=val(f,'action'), currency=val(f,'currency');
  const amount=val(f,'amount'), method=val(f,'method'), request=val(f,'request');
  const reference=val(f,'reference'), payment=val(f,'payment'), reason=val(f,'reason');
  if(!uuid(id) || !['record','reverse'].includes(action)) result('invalid');
  if(action==='record' && (!uuid(request) || !/^[1-9][0-9]{0,18}$/.test(amount) || BigInt(amount)>9223372036854775807n || !['cash','card'].includes(method) || !['TOMAN','IRR'].includes(currency) || !reference || reference.length>100 || /[\x00-\x1f]/.test(reference))) result('invalid',id);
  if(action==='reverse' && (!uuid(payment) || !reason || reason.length>300 || /[\x00-\x1f]/.test(reason))) result('invalid',id);
  let outcome:string;
  try {
    outcome=await db().begin(async tx => {
      const [order]=await tx`select o.branch_id,o.state,o.unit,i.total from salon.orders o join salon.invoices i on i.order_id=o.id where o.id=${id} and exists(select from salon.staff_branch_roles r join salon.role_permissions rp on rp.role_code=r.role_code join salon.branch_staff bs on bs.staff_id=r.staff_id and bs.branch_id=r.branch_id join salon.branches b on b.id=r.branch_id where r.staff_id=${account.staff_id} and r.branch_id=o.branch_id and bs.active and b.active and rp.permission_code=${`nexora.payment.${action}`}) for update of o`;
      if(!order) reject('denied');
      if(action==='reverse') {
        const [p]=await tx`select p.status from salon.payments p join salon.manual_payment_log l on l.payment_id=p.id where p.id=${payment} and p.order_id=${id} and p.provider='nexora-manual'`;
        if(!p || p.status!=='captured') reject('not-reversible');
        await tx`update salon.payments set status='refunded' where id=${payment}`;
        await tx`update salon.manual_payment_log set reversed_at=now(),reversed_by=${account.id},reason=${reason} where payment_id=${payment}`;
        await tx`insert into salon.audit_events(actor_id,branch_id,action,entity_type,entity_id,details) values (${account.id},${order.branch_id},'manual_payment_reversed','payment',${payment},${tx.json({reason})})`;
        return 'reversed';
      }
      const [old]=await tx`select p.order_id,p.amount,p.method,p.unit,l.reference,l.actor_id from salon.manual_payment_log l join salon.payments p on p.id=l.payment_id where l.request_id=${request}`;
      if(old) {
        if(old.actor_id===account.id && old.order_id===id && old.amount===amount && old.method===method && old.unit===currency && old.reference===reference) return 'already-recorded';
        reject('duplicate');
      }
      if(order.state!=='confirmed' || order.unit!==currency) reject('state');
      const [{paid,seen}]=await tx`select coalesce(sum(p.amount) filter(where status='captured'),0)::text as paid, exists(select from salon.manual_payment_log l join salon.payments q on q.id=l.payment_id where q.order_id=${id} and q.method=${method} and l.reference=${reference}) as seen from salon.payments p where p.order_id=${id}`;
      if(seen) reject('duplicate');
      if(BigInt(amount)>BigInt(order.total)-BigInt(paid)) reject('over');
      const pid=randomUUID();
      await tx`insert into salon.payments(id,order_id,unit,amount,method,provider,reference,status) values (${pid},${id},${currency},${amount},${method},'nexora-manual',${pid},'captured')`;
      await tx`insert into salon.manual_payment_log(payment_id,actor_id,request_id,reference) values (${pid},${account.id},${request},${reference})`;
      await tx`insert into salon.audit_events(actor_id,branch_id,action,entity_type,entity_id,details) values (${account.id},${order.branch_id},'manual_payment_recorded','payment',${pid},${tx.json({amount,currency,method})})`;
      return 'recorded';
    });
  } catch(e) {
    if(e instanceof Rejected) outcome=e.message;
    else if((e as {code?:string}|null)?.code==='23505') outcome='duplicate';
    else { console.error('Manual payment transaction failed'); outcome='unavailable'; }
  }
  result(outcome,id);
}
