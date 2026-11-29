import { SuiteNode } from "@/components/suite";
import { resourceStatuses } from "./resources-data";

export function ResourceFilters() {
  return (
    <div className="filterbar">
      <label className="field">
        <span>جست‌وجو در ردیف‌ها</span>
        <SuiteNode tag="input" kind="query" attrs={{ type: "search", "data-search": "", placeholder: "نام، کد یا عنوان…" }} />
      </label>
      <label className="field">
        <span>وضعیت</span>
        <SuiteNode tag="select" kind="filter" attrs={{ "data-filter": "" }}>
          <option value="">همه</option>
          {resourceStatuses.map((status) => <option key={status}>{status}</option>)}
        </SuiteNode>
      </label>
    </div>
  );
}
