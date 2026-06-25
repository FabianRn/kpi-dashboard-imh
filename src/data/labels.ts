import type { KpiCategory } from "../types/kpi";

export const MONTH_LABELS = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
] as const;

export const CATEGORY_LABELS: Record<KpiCategory, string> = {
  medicion: "Medición",
  calibracion: "Calibración",
  inspeccion: "Inspección",
  laboratorio: "Laboratorio",
  documentacion: "Documentación",
  seguridad: "Seguridad",
  gestion: "Gestión",
};

export const CATEGORY_COLORS: Record<KpiCategory, string> = {
  medicion: "#0078d4",
  calibracion: "#00b7c3",
  inspeccion: "#8764b8",
  laboratorio: "#ca5010",
  documentacion: "#498205",
  seguridad: "#d13438",
  gestion: "#5c2d91",
};
