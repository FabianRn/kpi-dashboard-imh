import { CATEGORY_LABELS } from "../data/labels";
import type { MonthIndicator } from "../types/kpi";
import { EditableText } from "./EditableText";

interface IndicatorTableProps {
  indicators: MonthIndicator[];
  monthLabel: string;
  onUpdate: (id: string, patch: Partial<MonthIndicator>) => void;
}

export function IndicatorTable({
  indicators,
  monthLabel,
  onUpdate,
}: IndicatorTableProps) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-col gap-2 border-b border-slate-200 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">
            Matriz de indicadores — {monthLabel}
          </h2>
          <p className="text-xs text-slate-500">
            Edite en línea: nombre, cumplimiento y observaciones. Cálculo: cumplidos ÷ 32.
          </p>
        </div>
        <p className="text-xs font-medium text-slate-600">
          Total registros: {indicators.length}
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-600">
            <tr>
              <th className="px-3 py-3 font-semibold">#</th>
              <th className="px-3 py-3 font-semibold">Código</th>
              <th className="px-3 py-3 font-semibold">Indicador</th>
              <th className="px-3 py-3 font-semibold">Categoría</th>
              <th className="px-3 py-3 font-semibold text-center">Cumple</th>
              <th className="px-3 py-3 font-semibold">Observaciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {indicators.map((ind, index) => (
              <tr
                key={ind.id}
                className={ind.met ? "bg-white" : "bg-red-50/40"}
              >
                <td className="px-3 py-2 tabular-nums text-slate-500">
                  {index + 1}
                </td>
                <td className="px-3 py-2 font-mono text-xs text-slate-700">
                  {ind.code}
                </td>
                <td className="max-w-xs px-3 py-2">
                  <EditableText
                    value={ind.name}
                    onChange={(name) => onUpdate(ind.id, { name })}
                    className="font-medium text-slate-900"
                  />
                  <p className="mt-0.5 text-xs text-slate-500 line-clamp-2">
                    {ind.description}
                  </p>
                </td>
                <td className="px-3 py-2 text-xs text-slate-600">
                  {CATEGORY_LABELS[ind.category]}
                </td>
                <td className="px-3 py-2 text-center">
                  <label className="inline-flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      checked={ind.met}
                      onChange={(e) => onUpdate(ind.id, { met: e.target.checked })}
                      className="h-4 w-4 rounded border-slate-300 text-[var(--accent)] focus:ring-[var(--accent)]"
                      aria-label={`Marcar cumplimiento de ${ind.name}`}
                    />
                    <span
                      className={`text-xs font-semibold ${
                        ind.met ? "text-emerald-700" : "text-red-700"
                      }`}
                    >
                      {ind.met ? "Sí" : "No"}
                    </span>
                  </label>
                </td>
                <td className="min-w-[180px] px-3 py-2">
                  <EditableText
                    value={ind.notes}
                    onChange={(notes) => onUpdate(ind.id, { notes })}
                    placeholder="Agregar observación…"
                    multiline
                    className="text-xs text-slate-700"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
