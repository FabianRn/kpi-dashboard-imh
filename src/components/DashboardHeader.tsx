import { FileDown, HardDriveDownload, HardDriveUpload, RotateCcw, Save } from "lucide-react";
import { MONTH_LABELS } from "../data/labels";
import { EditableText } from "./EditableText";

interface DashboardHeaderProps {
  year: number;
  areaName: string;
  responsible: string;
  selectedMonth: number;
  lastSavedAt: string | null;
  saveNotice: string | null;
  exporting: boolean;
  onYearChange: (year: number) => void;
  onMetaChange: (patch: { areaName?: string; responsible?: string }) => void;
  onExportPdf: () => void;
  onExportJson: () => void;
  onImportJson: () => void;
  onResetMonth: () => void;
}

export function DashboardHeader({
  year,
  areaName,
  responsible,
  selectedMonth,
  lastSavedAt,
  saveNotice,
  exporting,
  onYearChange,
  onMetaChange,
  onExportPdf,
  onExportJson,
  onImportJson,
  onResetMonth,
}: DashboardHeaderProps) {
  return (
    <header className="flex flex-col gap-4 border-b border-slate-200 bg-white px-4 py-5 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
            Panel gerencial · Cumplimiento KPI
          </p>
          <h1 className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">
            <EditableText
              value={areaName}
              onChange={(v) => onMetaChange({ areaName: v })}
              className="font-bold"
            />
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Responsable:{" "}
            <EditableText
              value={responsible}
              onChange={(v) => onMetaChange({ responsible: v })}
              className="inline font-medium text-slate-800"
            />
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm">
            <span className="text-slate-600">Año</span>
            <select
              value={year}
              onChange={(e) => onYearChange(Number(e.target.value))}
              className="bg-transparent font-semibold text-slate-900 outline-none"
            >
              {[year - 1, year, year + 1].map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            onClick={onResetMonth}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            <RotateCcw size={16} />
            <span className="hidden sm:inline">Restaurar mes</span>
          </button>

          <button
            type="button"
            onClick={onExportJson}
            title="Descargar respaldo JSON para llevar a otro PC"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            <HardDriveDownload size={16} />
            <span className="hidden md:inline">Respaldo JSON</span>
          </button>

          <button
            type="button"
            onClick={onImportJson}
            title="Cargar respaldo JSON desde otro PC"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            <HardDriveUpload size={16} />
            <span className="hidden md:inline">Cargar JSON</span>
          </button>

          <button
            type="button"
            onClick={onExportPdf}
            disabled={exporting}
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
          >
            <FileDown size={16} />
            {exporting ? "Generando PDF…" : "Exportar PDF"}
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
        <span>
          Periodo activo: <strong className="text-slate-800">{MONTH_LABELS[selectedMonth - 1]} {year}</strong>
          {" · "}32 indicadores por mes
        </span>
        <span className="inline-flex items-center gap-1">
          <Save size={14} className="text-emerald-600" />
          {saveNotice ??
            (lastSavedAt
              ? `Último guardado: ${new Date(lastSavedAt).toLocaleString("es-CO")}`
              : "Guardado local · use Respaldo JSON al cambiar de PC")}
        </span>
      </div>
    </header>
  );
}
