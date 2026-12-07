import { useState } from "react";

import especialChamame from "../data/investigaciones/especialChamame";

import ReproductorMusical from "./ReproductorMusical";

import { useAudio } from "../context/AudioContext";

import "../styles/especialChamame.css";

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
          <header className="especial-portada">
            <span className="especial-etiqueta">
              ARGENTINA · ESPECIAL CHAMAMÉ
            </span>

            <div className="especial-ornamento">
              ─────── ✦ ───────
            </div>

            <h2>{especialChamame.titulo}</h2>

            <p className="especial-subtitulo">
              {especialChamame.subtitulo}
            </p>

            <p className="especial-introduccion">
              {especialChamame.introduccion}
            </p>

            <div className="especial-ornamento">
              ─────── ✦ ───────
            </div>
          </header>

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
                        ""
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

                <span className="especial-flecha">
                  →
                </span>
              </button>
            ))}
          </div>

          <footer className="especial-firma">
            <span>✦</span>

            <p>
              Porque nuestras raíces también cuentan
              nuestra propia historia.
            </p>

            <strong>Sofía Jimenez</strong>
          </footer>
        </>
      ) : (
        <section className="especial-detalle">
          <button
            type="button"
            className="pais-volver"
            onClick={volver}
          >
            ← Volver al Especial Chamamé
          </button>

          <span className="especial-numero">
            ESTACIÓN {estacionActiva.numero}
          </span>

          <h2>{estacionActiva.titulo}</h2>

          <p>{estacionActiva.descripcion}</p>

          {estacionActiva.id === "kilometro11" && (
            <ReproductorMusical
              musica={{
                titulo: "Escuchamos Kilómetro 11",
                nombre: "Kilómetro 11",
                descripcion:
                  "Una invitación a descubrir la sensibilidad musical del chamamé.",
                audio: "/audio/argentina/kilometro11.mp3",
                duracion: "Escuchar obra",
                credito: "Música: Tránsito Cocomarola",
              }}
            />
          )}
        </section>
      )}
    </div>
  );
}

export default EspecialChamame;