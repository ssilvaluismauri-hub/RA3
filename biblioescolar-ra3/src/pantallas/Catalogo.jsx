import { useState } from "react";
import Recomendador from "../componentes/Recomendador";
import { stockDisponible } from "../utilidades/reglas";

/* =====================================================
   PANTALLA: CATÁLOGO (búsqueda en tiempo real)
   ===================================================== */
export default function Catalogo({ libros, prestamos, irA }) {
  const [texto, setTexto] = useState("");
  const [categoria, setCategoria] = useState("Todas");
  const categorias = ["Todas", ...new Set(libros.map((l) => l.categoria))];

  const q = texto.trim().toLowerCase();
  const resultados = libros.filter(
    (l) =>
      (categoria === "Todas" || l.categoria === categoria) &&
      (l.titulo.toLowerCase().includes(q) || l.autor.toLowerCase().includes(q))
  );

  return (
    <section>
      <h1>Catálogo de libros</h1>
      <Recomendador libros={libros} prestamos={prestamos} irA={irA} />
      <div className="filtros">
        <input
          type="search"
          placeholder="Buscar por título o autor"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          aria-label="Buscar libro"
        />
        <select value={categoria} onChange={(e) => setCategoria(e.target.value)} aria-label="Categoría">
          {categorias.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>
      <p className="suave">{resultados.length} libro(s) encontrado(s)</p>

      {resultados.length === 0 && <p className="vacio">No hay libros con ese criterio. Prueba con otro título o categoría.</p>}

      <div className="rejilla">
        {resultados.map((l) => {
          const stock = stockDisponible(l, prestamos);
          return (
            <button key={l.id} className="libro" onClick={() => irA("detalle", l.id)}>
              <strong>{l.titulo}</strong>
              <span>{l.autor}</span>
              <span className="suave">{l.categoria}</span>
              <span className={stock > 0 ? "chip ok" : "chip alerta"}>
                {stock > 0 ? `${stock} disponible(s)` : "Agotado"}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
