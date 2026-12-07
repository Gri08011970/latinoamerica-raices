import { useState } from "react";

import GuardaArtesanal from "../components/GuardaArtesanal";
import TarjetaContenido from "../components/TarjetaContenido";

import "../styles/pais.css";

import ContenidoCultural from "../components/ContenidoCultural";
import { investigaciones } from "../data/investigaciones";

import ReproductorAmbiental from "../components/ReproductorAmbiental";

import { useAudio } from "../context/AudioContext";

import FuentesCulturales from "../components/FuentesCulturales";

import EspecialChamame from "../components/EspecialChamame";

const secciones = [
  {
    id: "territorio",
    icono: "🌎",
    titulo: "Territorio y raíces",
    descripcion: "Descubrimos dónde nació este ritmo.",
    color: "#304C3C",
  },
  {
    id: "historia",
    icono: "📜",
    titulo: "Historia y origen",
    descripcion: "Un viaje hacia sus orígenes culturales.",
    color: "#B95335",
  },
  {
    id: "musica",
    icono: "🎶",
    titulo: "Música y ritmo",
    descripcion: "Conocemos su identidad musical.",
    color: "#287C78",
  },
  {
    id: "instrumentos",
    icono: "🪇",
    titulo: "Instrumentos musicales",
    descripcion: "Los sonidos que cuentan su historia.",
    color: "#D6A13D",
  },
  {
    id: "danza",
    icono: "💃",
    titulo: "Danza y coreografía",
    descripcion: "Pasos, movimientos y expresión corporal.",
    color: "#B95335",
  },
  {
    id: "vestuario",
    icono: "🧵",
    titulo: "Vestuario tradicional",
    descripcion: "Colores, tejidos e identidad cultural.",
    color: "#304C3C",
  },
  {
    id: "vigencia",
    icono: "🎉",
    titulo: "Una tradición viva",
    descripcion: "Celebraciones y manifestaciones actuales.",
    color: "#D6A13D",
  },
  {
    id: "galeria",
    icono: "🎬",
    titulo: "Galería audiovisual",
    descripcion: "La música y la danza en movimiento.",
    color: "#287C78",
  },
];

const seccionChamame = {
  id: "especial",
  icono: "🪗",
  titulo: "Especial chamamé",
 descripcion: "Dos obras, sus historias y una creación propia.",
  color: "#B95335",
};

function Pais({ pais, onVolver }) {
  const [seccionActiva, setSeccionActiva] = useState(null);
  const { detenerInstrumento } = useAudio();

  const seccionesPais = pais.especial
    ? [...secciones, seccionChamame]
    : secciones;

  function abrirSeccion(seccion) {
    setSeccionActiva(seccion);
    window.scrollTo(0, 0);
  }

  function cerrarSeccion() {
    detenerInstrumento();
    setSeccionActiva(null);
    window.scrollTo(0, 0);
  }

  return (
    <main className="pais">
      <GuardaArtesanal />

      <div className="contenedor pais-contenido">
        {seccionActiva ? (
          <>
            <button className="pais-volver" onClick={cerrarSeccion}>
              ← Volver a {pais.nombre}
            </button>

            <section className="pais-seccion">
              <p className="pais-etiqueta">
                {pais.nombre} · {pais.ritmo}
              </p>

              <span className="pais-seccion-icono">{seccionActiva.icono}</span>

              <h1>{seccionActiva.titulo}</h1>

              <p>{seccionActiva.descripcion}</p>

              {pais.id === "argentina" && seccionActiva.id === "especial" ? (
                <EspecialChamame />
              ) : (
                <ContenidoCultural
                  key={`${pais.id}-${seccionActiva.id}`}
                  contenido={investigaciones[pais.id]?.[seccionActiva.id]}
                />
              )}
            </section>
          </>
        ) : (
          <>
            <button className="pais-volver" onClick={onVolver}>
              ← Volver al atlas musical
            </button>

            <header className="pais-encabezado">
              <p className="pais-etiqueta">
                ESTACIÓN {pais.numero} · {pais.region}
              </p>

              <h1>{pais.nombre.toUpperCase()}</h1>

              <h2>{pais.ritmo}</h2>

              <div className="pais-ornamento">◆ ◆ ◆</div>

              <p className="pais-frase">{pais.frase}</p>

              {pais.id === "argentina" && (
                <div className="argentina-bienvenida">
                  <div className="argentina-bienvenida-ornamento">
                    ─────── ✦ ───────
                  </div>

                  <span className="argentina-bienvenida-etiqueta">
                    EL REGRESO A CASA
                  </span>

                  <blockquote>
                    Hay músicas que nos invitan a viajar y otras que, desde el
                    primer acorde, nos hacen sentir que hemos vuelto a casa.
                  </blockquote>

                  <div className="argentina-bienvenida-ornamento">
                    ─────── ✦ ───────
                  </div>
                </div>
              )}
            </header>

            <section className="pais-explorar">
              <h2>Descubrí su cultura</h2>

              <p>Elegí qué aspecto de esta tradición querés conocer.</p>

              <div className="pais-cuadricula">
                {seccionesPais.map((seccion) => (
                  <TarjetaContenido
                    key={seccion.id}
                    icono={seccion.icono}
                    titulo={seccion.titulo}
                    descripcion={seccion.descripcion}
                    color={seccion.color}
                    onClick={() => abrirSeccion(seccion)}
                  />
                ))}
              </div>
            </section>
            <FuentesCulturales fuentes={investigaciones[pais.id]?.fuentes} />
          </>
        )}
      </div>

      <GuardaArtesanal />

      <ReproductorAmbiental pais={pais} />
    </main>
  );
}

export default Pais;
