import { db, session, branchAccess, uuid } from "@/lib/nexora-local";
import { perm } from "@/lib/service-config";
import { saveStage } from "@/lib/stage-actions";
import ui from "../service-edit.html/service-ui.module.css";
export type Query = Record<string, string | string[] | undefined>;
const path = "/panel/service-stages.html";
const messages: Record<string, string> = {
  saved: "مرحله ذخیره شد.",
  archived: "مرحله غیرفعال شد؛ منابع و مواد آن حفظ شدند.",
  duplicate: "ترتیب اجرا برای مراحل فعال همین خدمت باید یکتا باشد.",
  conflict: "نسخهٔ رکورد تغییر کرده است. دادهٔ فعلی را بررسی کنید.",
  invalid: "نام، ترتیب، مدت و مقدار مواد را بررسی کنید.",
  denied: "اجازهٔ تغییر این خدمت را ندارید.",
  unavailable: "ذخیره انجام نشد. اتصال و مجوز دیتابیس را بررسی کنید.",
};
export default async function Stages({ query }: { query: Query }) {
  const get = (k: string) =>
    typeof query[k] === "string" ? String(query[k]).slice(0, 160) : "";
  try {
    const a = await session();
    if (!a?.staff_id)
      return (
        <a className="btn" href="/panel/service-login.html">
          ورود با حساب مدیر شعبه
        </a>
      );
    const sql = db(),
      access = branchAccess(sql, a.staff_id, perm),
      branches =
        await sql`select id,name from salon.branches where id in (${access}) order by name,id`;
    if (!branches.length) return <p>شعبهٔ قابل مدیریت ندارید.</p>;
    const branch = String(
      (branches.find((b) => b.id === get("branch")) ?? branches[0]).id,
    );
    const services =
      await sql`select b.service_id id,coalesce(b.display_name,s.name) name,(b.active and s.active) active from salon.branch_services b join salon.services s on s.id=b.service_id where b.branch_id=${branch} order by active desc,name,id`;
    const svc = services.find((x) => x.id === get("service")) ?? services[0],
      service = String(svc?.id ?? ""),
      id = get("id");
    const link = (p: Record<string, string> = {}) =>
      path + "?" + new URLSearchParams({ branch, service, ...p });
    const status = get("status") || "active",
      q = get("q"),
      pn = Math.min(100000, Math.max(1, parseInt(get("p")) || 1));
    const base = sql`from salon.branch_service_stages t where t.branch_id=${branch} and t.service_id=${service || null} and t.branch_id in (${access})`;
    const notice = Object.hasOwn(messages, get("result")) ? (
      <p role="status">{messages[get("result")]}</p>
    ) : null;
    if (svc && (id || get("mode") === "new")) {
      const [r] = uuid(id) ? await sql`select t.* ${base} and t.id=${id}` : [];
      if (id && !r)
        return (
          <p>
            مرحله یافت نشد. <a href={link()}>فهرست مراحل</a>
          </p>
        );
      const locked = !!(r && !r.active) || !svc.active;
      const resources =
        await sql`select x.id,x.name,y.resource_id is not null chosen from salon.resources x left join salon.branch_stage_resources y on y.resource_id=x.id and y.stage_id=${r?.id ?? null} where x.branch_id=${branch} and (x.active or y.resource_id is not null) order by x.name,x.id`;
      const products =
        await sql`select x.id,x.name,x.unit_of_measure,m.quantity from salon.products x left join salon.branch_stage_materials m on x.id=m.product_id and m.stage_id=${r?.id ?? null} where x.active or m.product_id is not null order by x.name,x.id`;
      const hidden = (mode: string) =>
        Object.entries({
          branch,
          service,
          id,
          version: String(r?.edit_version ?? ""),
          mode,
        }).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />);
      return (
        <section className={`${ui.workspace} card`}>
          <header className={ui.bar}>
            <div>
              <small>{svc.name}</small>
              <h2>
                {locked ? "مشاهدهٔ مرحله" : id ? "ویرایش مرحله" : "مرحلهٔ جدید"}
              </h2>
            </div>
            <a className="btn" href={link()}>
              بازگشت به فهرست
            </a>
          </header>
          {notice}
          <form action={saveStage}>
            {hidden(id ? "edit" : "create")}
            <fieldset disabled={locked}>
              <legend>مشخصات مرحله</legend>
              <div className={ui.grid}>
                {[
                  ["name", "نام مرحله"],
                  ["stage_order", "ترتیب اجرا"],
                  ["minutes", "مدت (دقیقه)"],
                  ["skill", "مهارت مورد نیاز"],
                ].map(([k, label]) => (
                  <label className="field" key={k}>
                    {label}
                    <input
                      name={k}
                      required={k !== "skill"}
                      maxLength={160}
                      inputMode={
                        ["minutes", "stage_order"].includes(k)
                          ? "numeric"
                          : "text"
                      }
                      defaultValue={r?.[k] ?? ""}
                    />
                  </label>
                ))}
                <label className="field">
                  حضور متخصص
                  <select
                    name="specialist"
                    defaultValue={r?.specialist ?? "الزامی"}
                  >
                    {["الزامی", "پایش دوره‌ای", "بدون متخصص"].map((x) => (
                      <option key={x}>{x}</option>
                    ))}
                  </select>
                </label>
              </div>
              <h3>منابع هم‌زمان</h3>
              {!resources.length && <p>منبع فعالی در شعبه ثبت نشده است.</p>}
              {resources.map((x) => (
                <label key={x.id}>
                  <input
                    type="checkbox"
                    name="resource"
                    value={x.id}
                    defaultChecked={x.chosen}
                  />{" "}
                  {x.name}{" "}
                </label>
              ))}
              <h3>مواد استاندارد مرحله</h3>
              <p>
                فقط مقدار مواد مصرفی را بنویسید. برای حذف یک ماده مقدارش را پاک
                کنید.
              </p>
              <div className={ui.grid}>
                {products.map((x) => (
                  <label className="field" key={x.id}>
                    {x.name} ({x.unit_of_measure})
                    <input
                      inputMode="decimal"
                      name={"qty:" + x.id}
                      defaultValue={x.quantity ?? ""}
                    />
                  </label>
                ))}
              </div>
              {!products.length && <p>ماده‌ای در کاتالوگ انبار موجود نیست.</p>}
            </fieldset>
            {!locked && <button className="btn primary">ذخیرهٔ مرحله</button>}
          </form>
          {id && !locked && (
            <details className={ui.archive}>
              <summary>غیرفعال‌سازی مرحله</summary>
              <p>مرحله از فهرست فعال همین خدمت خارج می‌شود.</p>
              <form action={saveStage}>
                {hidden("archive")}
                <button className="btn">تأیید غیرفعال‌سازی</button>
              </form>
            </details>
          )}
        </section>
      );
    }
    const rows = svc
      ? await sql`select t.*, (select string_agg(r.name,'، ' order by r.name) from salon.branch_stage_resources x join salon.resources r on r.id=x.resource_id where x.stage_id=t.id) resources,(select string_agg(p.name||' '||m.quantity||' '||p.unit_of_measure,'، ' order by p.name) from salon.branch_stage_materials m join salon.products p on p.id=m.product_id where m.stage_id=t.id) materials ${base} and (${status}='all' or t.active=(${status}='active')) and strpos(lower(t.name),lower(${q}))>0 order by t.stage_order,t.id limit 51 offset ${(pn - 1) * 50}`
      : [];
    return (
      <section className={`${ui.workspace} card`}>
        <header className={ui.bar}>
          <h2>فهرست مراحل خدمت</h2>
          {svc?.active && (
            <a href={link({ mode: "new" })} className="btn primary">
              ＋ مرحلهٔ جدید
            </a>
          )}
        </header>
        {notice}
        <form action={path} className={ui.search}>
          <label>
            شعبه
            <select name="branch" defaultValue={branch}>
              {branches.map((x) => (
                <option key={x.id} value={x.id}>
                  {x.name}
                </option>
              ))}
            </select>
          </label>
          <button className="btn">انتخاب شعبه</button>
        </form>
        {svc ? (
          <>
            <form action={path} className={ui.search}>
              <input type="hidden" name="branch" value={branch} />
              <label>
                خدمت
                <select name="service" defaultValue={service}>
                  {services.map((x) => (
                    <option key={x.id} value={x.id}>
                      {x.name}
                      {!x.active ? " (غیرفعال)" : ""}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                نام مرحله
                <input name="q" type="search" defaultValue={q} />
              </label>
              <label>
                وضعیت
                <select name="status" defaultValue={status}>
                  <option value="active">فعال</option>
                  <option value="inactive">غیرفعال</option>
                  <option value="all">همه</option>
                </select>
              </label>
              <button className="btn">اعمال / جست‌وجو</button>
            </form>
            <div className={ui.scroll}>
              <table className="datatable">
                <thead>
                  <tr>
                    {[
                      "ترتیب",
                      "مرحله",
                      "مدت",
                      "متخصص / مهارت",
                      "منابع",
                      "مواد",
                      "وضعیت",
                      "عملیات",
                    ].map((x) => (
                      <th key={x}>{x}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.slice(0, 50).map((x) => (
                    <tr key={x.id}>
                      <td>{x.stage_order}</td>
                      <td>{x.name}</td>
                      <td>{x.minutes} دقیقه</td>
                      <td>
                        {[x.specialist, x.skill].filter(Boolean).join(" / ")}
                      </td>
                      <td>{x.resources || "—"}</td>
                      <td>{x.materials || "—"}</td>
                      <td>{x.active ? "فعال" : "غیرفعال"}</td>
                      <td>
                        <a href={link({ id: x.id })}>
                          {x.active && svc.active ? "ویرایش" : "مشاهده"}
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {!rows.length && <p>مرحله‌ای با این انتخاب پیدا نشد.</p>}
            <nav className={ui.bar}>
              {pn > 1 && (
                <a href={link({ q, status, p: String(pn - 1) })}>صفحهٔ قبل</a>
              )}
              {rows.length > 50 && (
                <a href={link({ q, status, p: String(pn + 1) })}>صفحهٔ بعد</a>
              )}
            </nav>
          </>
        ) : (
          <p>هنوز خدمتی برای این شعبه تعریف نشده است.</p>
        )}
      </section>
    );
  } catch {
    return (
      <p role="alert">
        بارگذاری مراحل انجام نشد. اتصال دیتابیس، مجوزها و نصب مهاجرت مراحل را
        بررسی کنید.
      </p>
    );
  }
}
