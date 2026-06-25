import { INDICATORS_PER_MONTH } from "../types/kpi";
import type {
  CategoryCompliance,
  MonthIndicator,
  MonthRecord,
  MonthlyCompliance,
} from "../types/kpi";
import { CATEGORY_LABELS, MONTH_LABELS } from "../data/labels";
import type { KpiCategory } from "../types/kpi";

export function computeMonthCompliance(indicators: MonthIndicator[]): {
  met: number;
  total: number;
  percent: number;
} {
  const total = INDICATORS_PER_MONTH;
  const met = indicators.filter((i) => i.met).length;
  const percent = Math.round((met / total) * 1000) / 10;
  return { met, total, percent };
}

export function buildMonthlySeries(months: MonthRecord[]): MonthlyCompliance[] {
  return months.map((m) => {
    const { met, total, percent } = computeMonthCompliance(m.indicators);
    return {
      month: m.month,
      monthLabel: MONTH_LABELS[m.month - 1],
      met,
      total,
      percent,
    };
  });
}

export function buildCategoryBreakdown(
  indicators: MonthIndicator[],
): CategoryCompliance[] {
  const categories = Object.keys(CATEGORY_LABELS) as KpiCategory[];
  return categories
    .map((category) => {
      const subset = indicators.filter((i) => i.category === category);
      if (subset.length === 0) return null;
      const met = subset.filter((i) => i.met).length;
      const total = subset.length;
      const percent = Math.round((met / total) * 1000) / 10;
      return {
        category,
        label: CATEGORY_LABELS[category],
        met,
        total,
        percent,
      };
    })
    .filter((x): x is CategoryCompliance => x !== null);
}

export function computeAnnualAverage(series: MonthlyCompliance[]): number {
  if (series.length === 0) return 0;
  const sum = series.reduce((acc, s) => acc + s.percent, 0);
  return Math.round((sum / series.length) * 10) / 10;
}

export function complianceTone(
  percent: number,
): "success" | "warning" | "danger" {
  if (percent >= 90) return "success";
  if (percent >= 75) return "warning";
  return "danger";
}
