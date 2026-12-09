import { useState } from "react";

import especialChamame from "../data/investigaciones/especialChamame";

import { useAudio } from "../context/AudioContext";

import "../styles/especialChamame.css";

import EstacionKilometro11 from "./EstacionKilometro11";

import EstacionElToro from "./EstacionElToro";

import EstacionMiHuella from "./EstacionMiHuella";

function EspecialChamame() {
  const [estacionActiva, setEstacionActiva] = useState(null);

  const { detenerInstrumento } = useAudio();

  function abrirEstacion(estacion) {
    detenerInstrumento();
    setEstacionActiva(estacion);
    window.scrollTo(0, 0);
  }

  function volver() {
    detenerInstrumento();
    setEstacionActiva(null);
    window.scrollTo(0, 0);
  }

  return (
    <div className="especial-chamame">
      {!estacionActiva ? (
        <>
          

          <div className="especial-estaciones">
            {especialChamame.estaciones.map((estacion) => (
              <button
                key={estacion.id}
                type="button"
                className="especial-tarjeta"
                style={{
                  "--estacion-color": estacion.color,
                }}
                onClick={() => abrirEstacion(estacion)}
              >
                <div className="especial-tarjeta-imagen">
                  {estacion.imagen ? (
                    <img
                      src={`${import.meta.env.BASE_URL}${estacion.imagen.replace(
                        /^\/+/,
                        "",
                      )}`}
                      alt={estacion.titulo}
                    />
                  ) : (
                    <span>{estacion.icono}</span>
                  )}
                </div>

                <div className="especial-tarjeta-texto">
                  <span className="especial-numero">
                    {estacion.numero} · {estacion.etiqueta}
                  </span>

                  <h3>{estacion.titulo}</h3>

                  <p>{estacion.descripcion}</p>
                </div>

                <span className="especial-flecha">→</span>
              </button>
            ))}
          </div>

          <footer className="especial-firma">
            <span>✦</span>

           

            <strong>Sofía Jimenez</strong>
          </footer>
        </>
        ) : (
  <>
    <button type="button" className="pais-volver" onClick={volver}>
      ← Volver al Especial Chamamé
    </button>

    <section className="especial-detalle">

          <span className="especial-numero">
            ESTACIÓN {estacionActiva.numero}
          </span>

          <h2>{estacionActiva.titulo}</h2>

          <p>{estacionActiva.descripcion}</p>

          {estacionActiva.id === "kilometro11" && <EstacionKilometro11 />}

          {estacionActiva.id === "eltoro" && <EstacionElToro />}

          {estacionActiva.id === "creacion" && <EstacionMiHuella />}
               </section>
        </>
      )}
    </div>
  );
}

export default EspecialChamame;
