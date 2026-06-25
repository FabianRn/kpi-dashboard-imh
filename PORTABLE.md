# Versión estática portable

## Concepto

| Modo | Qué necesitas | Para qué sirve |
|------|----------------|----------------|
| **Desarrollo** | `npm run dev` | Editar código y probar cambios |
| **Portable** | Carpeta `portable/` + `Abrir-Dashboard.bat` | Usar en cualquier PC sin instalar Node |

La versión portable **no usa `npm run dev`**. Es HTML + JS + CSS ya compilados. Sigue siendo interactiva (edición, gráficos, PDF, guardado) porque el JavaScript corre en el navegador.

## Generar la carpeta portable (una vez, en tu PC de desarrollo)

```bash
cd kpi-dashboard-imh
npm install
npm run build:portable
```

Se crea la carpeta **`portable/`** con todo lo necesario.

## Llevar a otro PC

1. Copia la carpeta **`portable`** completa (USB, OneDrive, red interna).
2. En el otro PC: doble clic en **`Abrir-Dashboard.bat`**.
3. No hace falta Node.js ni npm en ese equipo.

## Guardar y mover tus datos entre PCs

El navegador guarda en **localStorage** (por equipo y carpeta). Para no perder datos al cambiar de PC:

1. En el PC actual: **Respaldo JSON** → descarga `KPI-IMH-respaldo-2026.json`.
2. Copia ese archivo junto con la carpeta `portable` (o por correo).
3. En el PC nuevo: abre el dashboard → **Cargar JSON** → selecciona el archivo.

## Por qué no abrir `index.html` directo

Los navegadores modernos bloquean aplicaciones React empaquetadas abiertas como archivo (`file://`). El archivo `.bat` levanta un mini-servidor local en `http://127.0.0.1:8765` (solo en tu PC, sin internet).

## Actualizar indicadores o diseño

1. Edita el código fuente en el proyecto original.
2. Vuelve a ejecutar `npm run build:portable`.
3. Reemplaza la carpeta `portable` en los otros PCs (conserva el `.json` de respaldo si ya tenías datos).
