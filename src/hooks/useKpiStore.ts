import { useCallback, useEffect, useMemo, useState } from "react";
import { createMonthIndicators } from "../data/monthFactory";
import type { DashboardState, MonthIndicator, MonthRecord } from "../types/kpi";
import { INDICATORS_PER_MONTH } from "../types/kpi";

export const STORAGE_KEY = "kpi-dashboard-imh-v1";

function createInitialState(year: number): DashboardState {
  const months: MonthRecord[] = Array.from({ length: 12 }, (_, i) => ({
    month: i + 1,
    indicators: createMonthIndicators(i + 1),
    updatedAt: new Date().toISOString(),
  }));

  return {
    year,
    areaName: "Inspección y Medición de Hidrocarburos",
    responsible: "Coordinación IMH",
    months,
    lastSavedAt: null,
  };
}

function loadState(): DashboardState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState(new Date().getFullYear());
    const parsed = JSON.parse(raw) as DashboardState;
    if (!parsed.months?.length) return createInitialState(new Date().getFullYear());
    parsed.months.forEach((m) => {
      if (m.indicators.length !== INDICATORS_PER_MONTH) {
        m.indicators = createMonthIndicators(m.month);
      }
    });
    return parsed;
  } catch {
    return createInitialState(new Date().getFullYear());
  }
}

export function useKpiStore() {
  const [state, setState] = useState<DashboardState>(loadState);
  const [selectedMonth, setSelectedMonth] = useState(() => new Date().getMonth() + 1);
  const [saveNotice, setSaveNotice] = useState<string | null>(null);

  const currentMonthRecord = useMemo(
    () => state.months.find((m) => m.month === selectedMonth) ?? state.months[0],
    [state.months, selectedMonth],
  );

  const persist = useCallback((next: DashboardState) => {
    const stamped = { ...next, lastSavedAt: new Date().toISOString() };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stamped));
    setState(stamped);
    setSaveNotice("Cambios guardados automáticamente");
    window.setTimeout(() => setSaveNotice(null), 2500);
  }, []);

  const updateIndicator = useCallback(
    (indicatorId: string, patch: Partial<MonthIndicator>) => {
      setState((prev) => {
        const months = prev.months.map((m) => {
          if (m.month !== selectedMonth) return m;
          return {
            ...m,
            updatedAt: new Date().toISOString(),
            indicators: m.indicators.map((ind) =>
              ind.id === indicatorId ? { ...ind, ...patch } : ind,
            ),
          };
        });
        const next = { ...prev, months };
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...next, lastSavedAt: new Date().toISOString() }));
        return next;
      });
    },
    [selectedMonth],
  );

  const setYear = useCallback((year: number) => {
    persist({ ...state, year });
  }, [persist, state]);

  const setMeta = useCallback(
    (patch: Partial<Pick<DashboardState, "areaName" | "responsible">>) => {
      persist({ ...state, ...patch });
    },
    [persist, state],
  );

  const resetMonth = useCallback(() => {
    const months = state.months.map((m) =>
      m.month === selectedMonth
        ? {
            month: selectedMonth,
            indicators: createMonthIndicators(selectedMonth),
            updatedAt: new Date().toISOString(),
          }
        : m,
    );
    persist({ ...state, months });
  }, [persist, selectedMonth, state]);

  const resetAll = useCallback(() => {
    if (!window.confirm("¿Restaurar todos los meses al catálogo inicial? Se perderán los datos editados.")) {
      return;
    }
    persist(createInitialState(state.year));
  }, [persist, state.year]);

  const replaceState = useCallback(
    (next: DashboardState) => {
      persist(next);
      setSaveNotice("Datos importados correctamente");
      window.setTimeout(() => setSaveNotice(null), 3000);
    },
    [persist],
  );

  useEffect(() => {
    const onBeforeUnload = () => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [state]);

  return {
    state,
    selectedMonth,
    setSelectedMonth,
    currentMonthRecord,
    updateIndicator,
    setYear,
    setMeta,
    resetMonth,
    resetAll,
    replaceState,
    saveNotice,
  };
}
