import { createMonthIndicators } from "../data/monthFactory";
import type { DashboardState } from "../types/kpi";
import { INDICATORS_PER_MONTH } from "../types/kpi";

function normalizeImportedState(raw: DashboardState): DashboardState {
  if (!raw || typeof raw !== "object" || !Array.isArray(raw.months)) {
    throw new Error("El archivo no tiene el formato del dashboard KPI.");
  }

  const year = typeof raw.year === "number" ? raw.year : new Date().getFullYear();

  const months = raw.months.map((m) => {
    const month = typeof m.month === "number" ? m.month : 1;
    let indicators = Array.isArray(m.indicators) ? m.indicators : [];
    if (indicators.length !== INDICATORS_PER_MONTH) {
      indicators = createMonthIndicators(month);
    }
    return {
      month,
      indicators,
      updatedAt: m.updatedAt ?? new Date().toISOString(),
    };
  });

  while (months.length < 12) {
    const month = months.length + 1;
    months.push({
      month,
      indicators: createMonthIndicators(month),
      updatedAt: new Date().toISOString(),
    });
  }

  return {
    year,
    areaName: raw.areaName ?? "Inspección y Medición de Hidrocarburos",
    responsible: raw.responsible ?? "Coordinación IMH",
    months: months.slice(0, 12),
    lastSavedAt: new Date().toISOString(),
  };
}

export function downloadStateJson(state: DashboardState): void {
  const payload = JSON.stringify(state, null, 2);
  const blob = new Blob([payload], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `KPI-IMH-respaldo-${state.year}.json`;
  anchor.click();
  URL.revokeObjectURL(url);
}

export function pickAndImportState(): Promise<DashboardState> {
  return new Promise((resolve, reject) => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".json,application/json";

    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) {
        reject(new Error("cancelled"));
        return;
      }
      try {
        const text = await file.text();
        const parsed = JSON.parse(text) as DashboardState;
        resolve(normalizeImportedState(parsed));
      } catch (error) {
        reject(
          error instanceof Error
            ? error
            : new Error("No se pudo leer el archivo JSON."),
        );
      }
    };

    input.click();
  });
}
