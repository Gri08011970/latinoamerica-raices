import { useState } from "react";

import GuardaArtesanal from "../components/GuardaArtesanal";
import MapaLatinoamerica from "../components/MapaLatinoamerica";
import { paises } from "../data/paises";

import "../styles/viaje.css";

function Viaje({ onVolver, onSeleccionar }) {
  const [paisActivo, setPaisActivo] = useState(null);

  return (
    <main className="viaje">
      <GuardaArtesanal />

      <div className="contenedor viaje-contenido">
        <button
          className="viaje-volver"
          onClick={onVolver}
        >
          ← Volver a la portada
        </button>

        <header className="viaje-encabezado">
          <p className="viaje-etiqueta">
             RITMOS LATINOAMERICANOS (ATLAS INTERACTIVO)
          </p>

          <h1>Elegí un país</h1>

        </header>

        <section className="viaje-distribucion">
          <MapaLatinoamerica
            onSeleccionar={onSeleccionar}
            paisActivo={paisActivo}
            onResaltar={setPaisActivo}
          />

          <div className="viaje-destinos">
            {paises.map((pais) => (
              <button
                key={pais.id}
                className={`destino ${
                  paisActivo === pais.id
                    ? "destino-activo"
                    : ""
                }`}
                style={{
                  "--color-pais": pais.color,
                }}
                onMouseEnter={() =>
                  setPaisActivo(pais.id)
                }
                onMouseLeave={() =>
                  setPaisActivo(null)
                }
                onFocus={() =>
                  setPaisActivo(pais.id)
                }
                onBlur={() =>
                  setPaisActivo(null)
                }
                onClick={() =>
                  onSeleccionar(pais)
                }
              >
                <span className="destino-numero">
                  {pais.numero}
                </span>

                <div className="destino-textos">
                  <h2>{pais.nombre}</h2>
                  <strong>{pais.ritmo}</strong>
                  <p>{pais.frase}</p>
                </div>

                <span className="destino-flecha">
                  →
                </span>
              </button>
            ))}
          </div>
        </section>

        <footer className="viaje-pie">
         
          <small>
            Cartografía: Natural Earth
          </small>
        </footer>
      </div>

      <GuardaArtesanal />
    </main>
  );
}

export default Viaje;