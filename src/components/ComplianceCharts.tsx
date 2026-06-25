import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { CATEGORY_COLORS } from "../data/labels";
import type { CategoryCompliance, MonthlyCompliance } from "../types/kpi";

interface ComplianceChartsProps {
  monthlySeries: MonthlyCompliance[];
  categoryBreakdown: CategoryCompliance[];
  selectedMonthLabel: string;
}

function ChartCard({
  title,
  caption,
  children,
}: {
  title: string;
  caption: string;
  children: React.ReactNode;
}) {
  return (
    <article className="flex min-h-[280px] flex-col rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="text-sm font-semibold text-slate-900">{title}</h2>
      <p className="mb-3 text-xs text-slate-500">{caption}</p>
      <div className="min-h-[220px] flex-1">{children}</div>
    </article>
  );
}

export function ComplianceCharts({
  monthlySeries,
  categoryBreakdown,
  selectedMonthLabel,
}: ComplianceChartsProps) {
  return (
    <section className="grid grid-cols-1 gap-4 xl:grid-cols-3">
      <ChartCard
        title="Cumplimiento mensual (%)"
        caption="Fuente: 32 indicadores por mes · Eje Y: porcentaje de cumplimiento"
      >
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={monthlySeries} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="monthLabel" tick={{ fontSize: 10 }} interval={1} angle={-35} textAnchor="end" height={50} />
            <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} unit="%" />
            <Tooltip
              formatter={(value: number) => [`${value}%`, "Cumplimiento"]}
              labelFormatter={(label) => `Mes: ${label}`}
            />
            <Bar dataKey="percent" name="Cumplimiento" radius={[4, 4, 0, 0]}>
              {monthlySeries.map((entry) => (
                <Cell
                  key={entry.month}
                  fill={entry.percent >= 90 ? "#059669" : entry.percent >= 75 ? "#d97706" : "#dc2626"}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard
        title="Tendencia anual"
        caption="Serie: cumplimiento mensual · Unidad: %"
      >
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={monthlySeries} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="monthLabel" tick={{ fontSize: 10 }} />
            <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} unit="%" />
            <Tooltip formatter={(value: number) => [`${value}%`, "Cumplimiento"]} />
            <Legend />
            <Line
              type="monotone"
              dataKey="percent"
              name="Cumplimiento"
              stroke="#0078d4"
              strokeWidth={2}
              dot={{ r: 3 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard
        title={`Cumplimiento por categoría — ${selectedMonthLabel}`}
        caption="Distribución de los 32 indicadores agrupados por área"
      >
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie
              data={categoryBreakdown}
              dataKey="met"
              nameKey="label"
              cx="50%"
              cy="50%"
              innerRadius={45}
              outerRadius={75}
              paddingAngle={2}
              label={(props) => {
                const name = "label" in props ? String(props.label) : "";
                const pct = "percent" in props && typeof props.percent === "number"
                  ? (props.percent * 100).toFixed(0)
                  : "0";
                return `${name} ${pct}%`;
              }}
            >
              {categoryBreakdown.map((entry) => (
                <Cell
                  key={entry.category}
                  fill={CATEGORY_COLORS[entry.category]}
                />
              ))}
            </Pie>
            <Tooltip
              formatter={(_: number, __: string, item) => {
                const payload = item.payload as CategoryCompliance;
                return [
                  `${payload.met}/${payload.total} (${payload.percent}%)`,
                  payload.label,
                ];
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </ChartCard>
    </section>
  );
}
