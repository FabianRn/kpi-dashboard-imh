import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const portable = join(root, "portable");

rmSync(portable, { recursive: true, force: true });
mkdirSync(portable, { recursive: true });
cpSync(dist, portable, { recursive: true });
cpSync(join(root, "scripts", "servir.ps1"), join(portable, "servir.ps1"));

writeFileSync(
  join(portable, "Abrir-Dashboard.bat"),
  `@echo off
cd /d "%~dp0"
title Dashboard KPI IMH
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0servir.ps1"
`,
  "utf8",
);

writeFileSync(
  join(portable, "LEAME.txt"),
  `DASHBOARD KPI - VERSION PORTABLE (Inspeccion y Medicion de Hidrocarburos)
================================================================================

COMO ABRIR (en cualquier PC con Windows):
  1. Doble clic en: Abrir-Dashboard.bat
  2. Se abre el navegador automaticamente
  3. No cierre la ventana negra hasta terminar de usar el dashboard

MOVER A OTRO PC:
  1. Copie toda esta carpeta "portable" (USB, correo, red)
  2. En el PC destino: Abrir-Dashboard.bat
  3. Antes de cambiar de PC: boton "Respaldo JSON" en el dashboard
  4. En el PC nuevo: boton "Cargar JSON" con el mismo archivo

FUNCIONES (igual que la version en desarrollo):
  - 32 indicadores por mes, cumplimiento automatico
  - Edicion en linea, graficos, exportar PDF
  - Guardado en el navegador (localStorage)
  - Respaldo / carga JSON para llevar datos entre equipos

IMPORTANTE:
  - No abra solo index.html con doble clic (el navegador bloquea la app)
  - Siempre use Abrir-Dashboard.bat
  - No requiere Node.js ni npm en el PC de uso, solo para generar esta carpeta

REGENERAR esta carpeta (solo en PC de desarrollo):
  npm run build:portable
`,
  "utf8",
);

console.log("Carpeta portable lista:", portable);
