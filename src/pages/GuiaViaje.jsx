import GuardaArtesanal from "../components/GuardaArtesanal";
import "../styles/guiaViaje.css";

const estaciones = [
  {
    icono: "🗺️",
    titulo: "PAISES",
    descripcion:
      
  "Podés seleccionar cualquiera de los seis países, haciendo clic sobre  el mapa o sobre su nombre en la lista de destinos.",
  },
  {
    icono: "📖",
    titulo: "HISTORIA",
    descripcion:
      "Cada país tiene su ubicación geográfica, el contexto histórico y los orígenes de su música y su danza tradicional.",
  },
  {
    icono: "🎧",
    titulo: "INSTRUMENTOS",
    descripcion:
      "En todas las tarjetas de los instrumentos podés ACTIVAR SUS SONIDOS individuales (No te los pierdas, se escuchan re lindo). ",
  },
  {
    icono: "👣",
    titulo: "Baile",
    descripcion:
      "Las plantillas coreográficas muestran ejemplos de los pasos, las posiciones y los desplazamientos de los bailarines.",
  },
  {
    icono: "🧵",
    titulo: "Tradiciones",
    descripcion:
      "Vestuarios tradicionales, celebraciones y manifestaciones culturales de estos ritmos.",
  },
  {
    icono: "🎬",
    titulo: "Videos",
    descripcion:
      "Las galerías audiovisuales contienen enlaces a interpretaciones musicales y danzas. Los recursos externos se abren en una nueva pestaña.",
  },
  {
    icono: "🪗",
    titulo: "CHAMAMÉ",
    descripcion:
      "El Especial Chamamé está dividido en tres secciones: Kilómetro 11, El toro y Producción personal.",
  },
  {
    icono: "📚",
    titulo: "Fuentes",
    descripcion:
      "Referencias de investigación de los contenidos y de bibliografía.",
  },
];

export default function GuiaViaje({ onVolver, onComenzar }) {
  return (
    <main className="guia-pagina">
      <GuardaArtesanal />

      <div className="guia-contenedor">
        <button className="guia-volver" onClick={onVolver}>
          ← Volver a la portada
        </button>

        <header className="guia-encabezado">
          <span className="guia-etiqueta">
            RITMOS LATINOAMERICANOS
          </span>

          <div className="guia-icono-principal">🧭</div>

          
        </header>

       

        <h2 className="guia-titulo-seccion">
          Profe Certo, te digo cómo recorrer todo el T.P.
        </h2>

        <div className="guia-estaciones">
          {estaciones.map((estacion, index) => (
            <article className="guia-estacion" key={estacion.titulo}>
              <div className="guia-estacion-icono">{estacion.icono}</div>

              <div>
                <span className="guia-estacion-numero">
                  PASO {String(index + 1).padStart(2, "0")}
                </span>

                <h3>{estacion.titulo}</h3>

                <p>{estacion.descripcion}</p>
              </div>
            </article>
          ))}
        </div>

       

        <footer className="guia-cierre">
          
          <span className="guia-firma">Sofi ♥</span>

          <button className="guia-comenzar" onClick={onComenzar}>
            Comenzar  →
          </button>
        </footer>
      </div>

      <GuardaArtesanal />
    </main>
  );
}
