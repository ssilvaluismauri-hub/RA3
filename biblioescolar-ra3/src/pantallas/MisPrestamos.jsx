import { hoy, deISO, diasRetraso, calcularMulta, soles } from "../utilidades/reglas";

/* =====================================================
   PANTALLA: MIS PRÉSTAMOS (estudiante)
   ===================================================== */
export default function MisPrestamos({ libros, prestamos, usuario }) {
  const mios = prestamos.filter((p) => p.codigo === usuario.codigo).sort((a, b) => b.id - a.id);
  const multaTotal = mios.reduce((s, p) => s + calcularMulta(p.vence, p.devuelto ? deISO(p.devuelto) : hoy()), 0);

  return (
    <section>
      <h1>Mis préstamos</h1>
      <p className="suave">Total de multas: <strong>{soles(multaTotal)}</strong></p>
      {mios.length === 0 && <p className="vacio">Aún no tienes préstamos. Busca un libro en el catálogo.</p>}
      <div className="lista">
        {mios.map((p) => {
          const libro = libros.find((l) => l.id === p.libroId);
          const ref = p.devuelto ? deISO(p.devuelto) : hoy();
          const dias = diasRetraso(p.vence, ref);
          let estado;
          if (p.devuelto) estado = <span className="chip">Devuelto el {p.devuelto}</span>;
          else if (dias > 0) estado = <span className="chip alerta">Vencido hace {dias} día(s) · multa {soles(calcularMulta(p.vence))}</span>;
          else estado = <span className="chip ok">En curso, vence el {p.vence}</span>;
          return (
            <div className="tarjeta fila" key={p.id}>
              <div>
                <strong>{libro.titulo}</strong>
                <div className="suave">Prestado el {p.fecha}</div>
              </div>
              {estado}
            </div>
          );
        })}
      </div>
    </section>
  );
}
