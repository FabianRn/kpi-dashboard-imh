import { useCallback, useMemo, useRef, useState } from "react";
import { ComplianceCharts } from "./components/ComplianceCharts";
import { DashboardHeader } from "./components/DashboardHeader";
import { IndicatorTable } from "./components/IndicatorTable";
import { KpiSummaryCards } from "./components/KpiSummaryCards";
import { MonthSelector } from "./components/MonthSelector";
import { MONTH_LABELS } from "./data/labels";
import { useKpiStore } from "./hooks/useKpiStore";
import {
  buildCategoryBreakdown,
  buildMonthlySeries,
  computeAnnualAverage,
  computeMonthCompliance,
} from "./utils/compliance";
import { downloadStateJson, pickAndImportState } from "./utils/dataTransfer";
import { exportDashboardToPdf } from "./utils/pdfExport";

export default function App() {
  const dashboardRef = useRef<HTMLDivElement>(null);
  const [exporting, setExporting] = useState(false);

  const {
    state,
    selectedMonth,
    setSelectedMonth,
    currentMonthRecord,
    updateIndicator,
    setYear,
    setMeta,
    resetMonth,
    replaceState,
    saveNotice,
  } = useKpiStore();

  const monthlySeries = useMemo(
    () => buildMonthlySeries(state.months),
    [state.months],
  );

  const monthStats = useMemo(
    () => computeMonthCompliance(currentMonthRecord.indicators),
    [currentMonthRecord.indicators],
  );

  const categoryBreakdown = useMemo(
    () => buildCategoryBreakdown(currentMonthRecord.indicators),
    [currentMonthRecord.indicators],
  );

  const annualPercent = useMemo(
    () => computeAnnualAverage(monthlySeries),
    [monthlySeries],
  );

  const { bestMonth, worstMonth } = useMemo(() => {
    const sorted = [...monthlySeries].sort((a, b) => b.percent - a.percent);
    return {
      bestMonth: sorted[0] ? `${sorted[0].monthLabel} (${sorted[0].percent}%)` : "—",
      worstMonth: sorted.at(-1)
        ? `${sorted.at(-1)!.monthLabel} (${sorted.at(-1)!.percent}%)`
        : "—",
    };
  }, [monthlySeries]);

  const handleExportPdf = useCallback(async () => {
    if (!dashboardRef.current) return;
    setExporting(true);
    try {
      const label = MONTH_LABELS[selectedMonth - 1];
      await exportDashboardToPdf(
        dashboardRef.current,
        `KPI-IMH-${state.year}-${label}.pdf`,
      );
    } finally {
      setExporting(false);
    }
  }, [selectedMonth, state.year]);

  const handleExportJson = useCallback(() => {
    downloadStateJson(state);
  }, [state]);

  const handleImportJson = useCallback(async () => {
    try {
      const imported = await pickAndImportState();
      replaceState(imported);
    } catch (error) {
      if (error instanceof Error && error.message === "cancelled") return;
      window.alert(
        error instanceof Error
          ? error.message
          : "No se pudo importar el archivo.",
      );
    }
  }, [replaceState]);

  return (
    <div className="min-h-screen bg-[var(--surface)]">
      <DashboardHeader
        year={state.year}
        areaName={state.areaName}
        responsible={state.responsible}
        selectedMonth={selectedMonth}
        lastSavedAt={state.lastSavedAt}
        saveNotice={saveNotice}
        exporting={exporting}
        onYearChange={setYear}
        onMetaChange={setMeta}
        onExportPdf={handleExportPdf}
        onExportJson={handleExportJson}
        onImportJson={handleImportJson}
        onResetMonth={resetMonth}
      />

      <div
        id="dashboard-export-root"
        ref={dashboardRef}
        className="mx-auto max-w-[1600px] space-y-5 px-4 py-5 sm:px-6 lg:px-8"
      >
        <MonthSelector
          months={state.months}
          selectedMonth={selectedMonth}
          onSelect={setSelectedMonth}
        />

        <KpiSummaryCards
          monthPercent={monthStats.percent}
          monthMet={monthStats.met}
          monthTotal={monthStats.total}
          annualPercent={annualPercent}
          pending={monthStats.total - monthStats.met}
          bestMonth={bestMonth}
          worstMonth={worstMonth}
        />

        <ComplianceCharts
          monthlySeries={monthlySeries}
          categoryBreakdown={categoryBreakdown}
          selectedMonthLabel={MONTH_LABELS[selectedMonth - 1]}
        />

        <IndicatorTable
          indicators={currentMonthRecord.indicators}
          monthLabel={MONTH_LABELS[selectedMonth - 1]}
          onUpdate={updateIndicator}
        />

        <footer className="pb-8 text-center text-xs text-slate-500">
          Dashboard KPI — Inspección y Medición de Hidrocarburos ·{" "}
          {state.year} fabianReyes fullStack· Datos almacenados localmente en el navegador
        </footer>
      </div>
    </div>
  );
}
