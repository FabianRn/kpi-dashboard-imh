import { MONTH_LABELS } from "../data/labels";
import { computeMonthCompliance } from "../utils/compliance";
import type { MonthRecord } from "../types/kpi";

interface MonthSelectorProps {
  months: MonthRecord[];
  selectedMonth: number;
  onSelect: (month: number) => void;
}

export function MonthSelector({
  months,
  selectedMonth,
  onSelect,
}: MonthSelectorProps) {
  return (
    <nav
      className="flex gap-2 overflow-x-auto pb-1"
      aria-label="Selección de mes"
    >
      {months.map((m) => {
        const { percent, met } = computeMonthCompliance(m.indicators);
        const active = m.month === selectedMonth;
        return (
          <button
            key={m.month}
            type="button"
            onClick={() => onSelect(m.month)}
            className={`shrink-0 rounded-lg border px-3 py-2 text-left transition ${
              active
                ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                : "border-slate-200 bg-white text-slate-800 hover:border-slate-300"
            }`}
          >
            <span className="block text-xs font-medium opacity-90">
              {MONTH_LABELS[m.month - 1]}
            </span>
            <span className="block text-sm font-bold tabular-nums">{percent}%</span>
            <span className={`block text-[10px] ${active ? "text-white/80" : "text-slate-500"}`}>
              {met}/32
            </span>
          </button>
        );
      })}
    </nav>
  );
}
