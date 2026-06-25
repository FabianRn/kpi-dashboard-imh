import { DEFAULT_INDICATORS } from "./defaultIndicators";
import type { MonthIndicator } from "../types/kpi";

export function createMonthIndicators(month: number): MonthIndicator[] {
  return DEFAULT_INDICATORS.map((tpl, index) => ({
    id: `${month}-${tpl.code}`,
    code: tpl.code,
    name: tpl.name,
    category: tpl.category,
    description: tpl.description,
    met: index % 3 !== 0,
    notes: "",
  }));
}
