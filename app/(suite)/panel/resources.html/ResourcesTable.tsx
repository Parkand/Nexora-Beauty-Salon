import { SuiteNode } from "@/components/suite";
import { resourceRows } from "./resources-data";

export function ResourcesTable() {
  return (
    <div className="scroll" tabIndex={0} role="region" aria-label="سوابق نمونه">
      <table className="datatable">
        <thead>
          <tr>
            <th scope="col">کد</th>
            <th scope="col">منبع</th>
            <th scope="col">نوع</th>
            <th scope="col">لاین</th>
            <th scope="col">ظرفیت</th>
            <th scope="col">وضعیت</th>
          </tr>
        </thead>
        <tbody>
          {resourceRows.map((row) => (
            <SuiteNode key={row.code} tag="tr" kind="row" attrs={{ "data-status": row.status }} detail={row.text}>
              <td>{row.code}</td>
              <td>{row.name}</td>
              <td>{row.kind}</td>
              <td>{row.line}</td>
              <td>{row.capacity}</td>
              <td><span className={row.status === "آزاد" ? "tag good" : "tag"}>{row.status}</span></td>
            </SuiteNode>
          ))}
        </tbody>
      </table>
    </div>
  );
}
