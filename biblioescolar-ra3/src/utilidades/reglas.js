/* =====================================================
   REGLAS Y UTILIDADES (matemática aplicada)
   ===================================================== */
export const TARIFA_MULTA = 0.5; // S/ por día de retraso
export const DIAS_PRESTAMO_INICIAL = 7; // días hábiles de préstamo (el bibliotecario puede cambiarlo)

export const hoy = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
};
export const aISO = (d) => d.toLocaleDateString("en-CA"); // AAAA-MM-DD
export const deISO = (s) => new Date(s + "T00:00:00");
export const desplazar = (n) => {
  const d = hoy();
  d.setDate(d.getDate() + n);
  return aISO(d);
};

// Fecha límite = fecha de préstamo + N días hábiles (se saltan sábado y domingo)
export function sumarDiasHabiles(fecha, n) {
  const d = new Date(fecha);
  let sumados = 0;
  while (sumados < n) {
    d.setDate(d.getDate() + 1);
    const dia = d.getDay();
    if (dia !== 0 && dia !== 6) sumados++;
  }
  return d;
}

// Días de retraso = fecha de referencia - fecha límite (mínimo 0)
export const diasRetraso = (vence, ref = hoy()) =>
  Math.max(0, Math.round((ref - deISO(vence)) / 86400000));

// Multa = días de retraso x tarifa diaria
export const calcularMulta = (vence, ref) => diasRetraso(vence, ref) * TARIFA_MULTA;

export const soles = (n) => "S/ " + n.toFixed(2);
export const emailValido = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
export const codigoValido = (s) => /^E\d{6}$/.test(s);
// Quita tildes y mayúsculas para comparar textos
export const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();

/* ---------- Persistencia en localStorage ---------- */
export const CLAVE_DATOS = "biblioescolar-datos-v1";
export function cargarGuardado() {
  try {
    const t = localStorage.getItem(CLAVE_DATOS);
    return t ? JSON.parse(t) : null;
  } catch (e) {
    return null;
  }
}
export function guardarDatos(datos) {
  try {
    localStorage.setItem(CLAVE_DATOS, JSON.stringify(datos));
  } catch (e) {}
}

// Stock disponible = total de ejemplares - préstamos activos
export const stockDisponible = (libro, prestamos) =>
  libro.total - prestamos.filter((p) => p.libroId === libro.id && !p.devuelto).length;
