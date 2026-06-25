export const INDICATORS_PER_MONTH = 32;

export type KpiCategory =
  | "medicion"
  | "calibracion"
  | "inspeccion"
  | "laboratorio"
  | "documentacion"
  | "seguridad"
  | "gestion";

export interface IndicatorTemplate {
  code: string;
  name: string;
  category: KpiCategory;
  description: string;
}

export interface MonthIndicator {
  id: string;
  code: string;
  name: string;
  category: KpiCategory;
  description: string;
  met: boolean;
  notes: string;
}

export interface MonthRecord {
  month: number;
  indicators: MonthIndicator[];
  updatedAt: string;
}

export interface DashboardState {
  year: number;
  areaName: string;
  responsible: string;
  months: MonthRecord[];
  lastSavedAt: string | null;
}

export interface MonthlyCompliance {
  month: number;
  monthLabel: string;
  met: number;
  total: number;
  percent: number;
}

export interface CategoryCompliance {
  category: KpiCategory;
  label: string;
  met: number;
  total: number;
  percent: number;
}
