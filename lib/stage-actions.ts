"use server";
import { redirect } from "next/navigation";
import { db, session, branchAccess, uuid } from "@/lib/nexora-local";
import { perm, serviceOrigin } from "@/lib/service-config";
export async function saveStage(form: FormData) {
  await serviceOrigin();
  const account = await session();
  if (!account?.staff_id) return redirect("/panel/service-login.html");
  const value = (k: string) => String(form.get(k) ?? "").trim(),
    digits = (s: string) =>
      s
        .replace(/[۰-۹]/g, (c) => String(c.charCodeAt(0) - 1776))
        .replace(/[٠-٩]/g, (c) => String(c.charCodeAt(0) - 1632))
        .replace("٫", ".");
  const branch = value("branch"),
    service = value("service"),
    mode = value("mode"),
    sql = db(),
    access = branchAccess(sql, account.staff_id, perm);
  let id = value("id"),
    result = "saved";
  try {
    if (
      !uuid(branch) ||
      !uuid(service) ||
      !["edit", "archive", "create"].includes(mode) ||
      (mode !== "create" && !uuid(id))
    )
      throw Error("invalid");
    await sql.begin(async (tx) => {
      const [can] =
        await tx`select 1 from salon.branch_services b join salon.services s on s.id=b.service_id where b.branch_id=${branch} and b.service_id=${service} and b.active and s.active and b.branch_id in (${access})`;
      if (!can) throw Error("denied");
      const target = tx`where branch_id=${branch} and service_id=${service} and id=${id || null} and active and edit_version::text=${value("version")}`;
      if (mode === "archive") {
        if (
          !(
            await tx`update salon.branch_service_stages set active=false,edit_version=edit_version+1 ${target}`
          ).count
        )
          throw Error("conflict");
        return;
      }
      const positive = (k: string) => {
        const n = digits(value(k));
        if (!/^\d+$/.test(n) || +n < 1 || +n > 2147483647)
          throw Error("invalid");
        return +n;
      };
      const fields = {
        name: value("name"),
        minutes: positive("minutes"),
        stage_order: positive("stage_order"),
        skill: value("skill"),
        specialist: value("specialist"),
      };
      if (
        !fields.name ||
        fields.name.length > 160 ||
        fields.skill.length > 160 ||
        !["الزامی", "پایش دوره‌ای", "بدون متخصص"].includes(fields.specialist)
      )
        throw Error("invalid");
      if (mode === "create") {
        const [row] =
          await tx`insert into salon.branch_service_stages ${tx({ ...fields, branch_id: branch, service_id: service })} returning id`;
        id = row.id;
      } else if (
        !(
          await tx`update salon.branch_service_stages set ${tx(fields)},edit_version=edit_version+1 ${target}`
        ).count
      )
        throw Error("conflict");
      const rr =
        await tx`select id from salon.resources where branch_id=${branch} and (active or id in(select resource_id from salon.branch_stage_resources where stage_id=${id}))`;
      const pp =
        await tx`select id from salon.products where active or id in(select product_id from salon.branch_stage_materials where stage_id=${id})`;
      await tx`delete from salon.branch_stage_resources where stage_id=${id}`;
      await tx`delete from salon.branch_stage_materials where stage_id=${id}`;
      for (const r of new Set(form.getAll("resource").map(String))) {
        if (!rr.some((x) => x.id === r)) throw Error("invalid");
        await tx`insert into salon.branch_stage_resources(branch_id,stage_id,resource_id) values(${branch},${id},${r})`;
      }
      for (const [k, v] of form.entries()) {
        if (!k.startsWith("qty:") || !String(v).trim()) continue;
        const n = digits(String(v).trim()),
          p = k.slice(4);
        if (
          !pp.some((x) => x.id === p) ||
          !/^\d{1,13}(\.\d{1,3})?$/.test(n) ||
          +n <= 0
        )
          throw Error("invalid");
        await tx`insert into salon.branch_stage_materials(stage_id,product_id,quantity) values(${id},${p},${n})`;
      }
    });
    if (mode === "archive") result = "archived";
  } catch (e) {
    const err = e as { code?: string; message?: string };
    result =
      err.code === "23505"
        ? "duplicate"
        : ["invalid", "denied", "conflict"].includes(err.message ?? "")
          ? String(err.message)
          : "unavailable";
  }
  redirect(
    "/panel/service-stages.html?" +
      new URLSearchParams({
        branch,
        service,
        result,
        ...(result === "archived"
          ? {}
          : mode === "create" && result !== "saved"
            ? { mode: "new" }
            : { id }),
      }),
  );
}
