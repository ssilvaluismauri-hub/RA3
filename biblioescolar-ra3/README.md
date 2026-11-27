# BiblioEscolar - Versión Beta (RA3)

Sistema de control de préstamos, devoluciones y disponibilidad de libros (React + Vite).

## Cómo ejecutarlo en Visual Studio Code

1. Abre esta carpeta en VS Code (Archivo > Abrir carpeta).
2. Abre la terminal (Ctrl + ñ) y ejecuta:

       npm install
       npm run dev

3. Abre en el navegador la dirección que muestra Vite (normalmente http://localhost:5173).

## Usuarios de prueba (clave 123456)

- Bibliotecario: biblioteca@colegio.edu.pe
- Estudiante: ana@colegio.edu.pe

## Estructura

- `src/pantallas/`: login, registro, catálogo, detalle, préstamos, mis préstamos y administración de libros.
- `src/componentes/`: campo de formulario, plazo de préstamo y asistente de recomendación.
- `src/utilidades/reglas.js`: reglas de cálculo (stock, fecha límite, multa) y persistencia en localStorage.
- `src/datos/datosEjemplo.js`: datos de ejemplo.
