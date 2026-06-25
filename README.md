# Dashboard KPI — Inspección y Medición de Hidrocarburos

Panel gerencial tipo Power BI para seguimiento de cumplimiento de **32 indicadores mensuales** del área IMH.

## Características

- **32 KPI por mes** → cumplimiento = indicadores cumplidos ÷ 32
- Gráficos de barras, tendencia anual y distribución por categoría
- **Edición en línea**: área, responsable, nombres, cumplimiento y observaciones
- **Persistencia** en `localStorage` del navegador
- **Exportación a PDF** del panel visible

## Requisitos

- Node.js 18+

## Instalación y ejecución

```bash
cd kpi-dashboard-imh
npm install
npm run dev
```

Abra la URL que muestra Vite (por defecto `http://localhost:5173`).

## Build de producción

```bash
npm run build
npm run preview
```

## Uso gerencial

1. Seleccione el **mes** en la barra superior de periodos.
2. Marque cada indicador como **Sí/No** según cumplimiento real.
3. El **porcentaje del mes** se actualiza al instante.
4. Use **Exportar PDF** para reportes a dirección o comités.
5. Los datos quedan en el equipo; para respaldo corporativo, planifique integración con API o Excel.

## Personalización

Edite el catálogo de los 32 indicadores en `src/data/defaultIndicators.ts`.

## Próximos pasos sugeridos

- Backend (PostgreSQL / SharePoint) para datos multiusuario
- Autenticación y roles (lectura vs. edición)
- Importación desde Excel plantilla IMH
