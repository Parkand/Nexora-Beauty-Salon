export const resourceStatuses = ["در حال استفاده", "آزاد", "تعمیرات"] as const;
type ResourceStatus = (typeof resourceStatuses)[number];

type Resource = {
  code: string;
  name: string;
  kind: string;
  line: string;
  capacity: string;
  status: ResourceStatus;
};

const resources: readonly Resource[] = [
  { code: "R-02", name: "صندلی رنگ ۰۲", kind: "صندلی", line: "رنگ", capacity: "۱", status: "در حال استفاده" },
  { code: "R-03", name: "میز ناخن ۰۳", kind: "ایستگاه", line: "ناخن", capacity: "۱", status: "آزاد" },
  { code: "R-06", name: "اتاق فیشیال", kind: "اتاق", line: "پوست", capacity: "۱", status: "آزاد" },
  { code: "E-01", name: "دستگاه بخور", kind: "تجهیزات", line: "پوست", capacity: "۱", status: "تعمیرات" },
];

export const resourceRows = resources.map((resource) => ({
  ...resource,
  text: [resource.code, resource.name, resource.kind, resource.line, resource.capacity, resource.status].join(""),
}));
