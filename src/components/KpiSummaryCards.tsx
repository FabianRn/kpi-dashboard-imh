import { Activity, CheckCircle2, Target, TrendingUp } from "lucide-react";
import { complianceTone } from "../utils/compliance";

interface KpiSummaryCardsProps {
  monthPercent: number;
  monthMet: number;
  monthTotal: number;
  annualPercent: number;
  pending: number;
  bestMonth: string;
  worstMonth: string;
}

const toneStyles = {
  success: "border-emerald-200 bg-emerald-50 text-emerald-800",
  warning: "border-amber-200 bg-amber-50 text-amber-800",
  danger: "border-red-200 bg-red-50 text-red-800",
};

export function KpiSummaryCards({
  monthPercent,
  monthMet,
  monthTotal,
  annualPercent,
  pending,
  bestMonth,
  worstMonth,
}: KpiSummaryCardsProps) {
  const tone = complianceTone(monthPercent);

  const cards = [
    {
      label: "Cumplimiento del mes",
      value: `${monthPercent}%`,
      sub: `${monthMet} de ${monthTotal} indicadores`,
      icon: Target,
      highlight: true,
    },
    {
      label: "Promedio anual",
      value: `${annualPercent}%`,
      sub: "12 meses · 32 KPI c/u",
      icon: TrendingUp,
    },
    {
      label: "Indicadores cumplidos",
      value: String(monthMet),
      sub: `Pendientes: ${pending}`,
      icon: CheckCircle2,
    },
    {
      label: "Rango anual",
      value: bestMonth,
      sub: `Menor: ${worstMonth}`,
      icon: Activity,
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map(({ label, value, sub, icon: Icon, highlight }) => (
        <article
          key={label}
          className={`rounded-xl border p-4 ${
            highlight ? toneStyles[tone] : "border-slate-200 bg-white"
          }`}
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide opacity-80">
                {label}
              </p>
              <p className="mt-2 text-2xl font-bold tabular-nums">{value}</p>
              <p className="mt-1 text-xs opacity-80">{sub}</p>
            </div>
            <Icon
              size={22}
              className={highlight ? "opacity-70" : "text-slate-400"}
              aria-hidden
            />
          </div>
        </article>
      ))}
    </section>
  );
}
