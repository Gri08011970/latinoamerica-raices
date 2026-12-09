import { investigaciones } from "../data/investigaciones";
import especialChamame from "../data/investigaciones/especialChamame";
import "../styles/bibliografia.css";

const destinos = [
  { id: "cuba", nombre: "Cuba", bandera: "cu", ritmo: "Son cubano" },
  { id: "mexico", nombre: "México", bandera: "mx", ritmo: "Jarabe tapatío" },
  { id: "colombia", nombre: "Colombia", bandera: "co", ritmo: "Cumbia" },
  { id: "peru", nombre: "Perú", bandera: "pe", ritmo: "Marinera norteña" },
  {
    id: "paraguay",
    nombre: "Paraguay",
    bandera: "py",
    ritmo: "Polca paraguaya",
  },
  { id: "argentina", nombre: "Argentina", bandera: "ar", ritmo: "Chamamé" },
];

function normalizarFuentes(recursos = []) {
  const unicas = new Map();

  recursos.forEach((recurso) => {
    if (!recurso?.url) return;

    if (!unicas.has(recurso.url)) {
      unicas.set(recurso.url, {
        nombre:
          recurso.nombre || recurso.titulo || recurso.fuente || recurso.url,
        descripcion: recurso.descripcion || "",
        url: recurso.url,
      });
    }
  });

  return [...unicas.values()];
}

function FuentesDesplegables({ icono, titulo, subtitulo, recursos }) {
  const fuentes = normalizarFuentes(recursos);

  return (
    <details className="bibliografia-grupo">
      <summary>
        <span className="bibliografia-icono">{icono}</span>

        <div className="bibliografia-grupo-titulo">
          <h3>{titulo}</h3>
          <p>{subtitulo}</p>
          <small>{fuentes.length} recursos</small>
        </div>

        <span className="bibliografia-flecha">⌄</span>
      </summary> 

      <div className="bibliografia-listado">
        {fuentes.length === 0 && (
          <p>No hay fuentes registradas en esta sección.</p>
        )}

        {fuentes.map((fuente, index) => (
          <article className="bibliografia-fuente" key={fuente.url}>
            <span className="bibliografia-numero">
              {String(index + 1).padStart(2, "0")}
            </span>

            <div>
              <h4>{fuente.nombre}</h4>

              {fuente.descripcion && <p>{fuente.descripcion}</p>}

              <a href={fuente.url} target="_blank" rel="noopener noreferrer">
                Consultar recurso ↗
              </a>
            </div>
          </article>
        ))}
      </div>
    </details>
  );
}

export default function Bibliografia({ onVolver }) {
  const kilometro11 = especialChamame.kilometro11;
  const eltoro = especialChamame.eltoro;

  return (
    <main className="bibliografia-pagina">
      <button className="bibliografia-volver" onClick={onVolver}>
        ← Volver
      </button>

      <header className="bibliografia-portada">
        <h1>Bibliografía y créditos</h1>

        <div className="bibliografia-ornamento">━━━━━ ◆ ━━━━━</div>
      </header>

      <section className="bibliografia-introduccion">
        <p>
          Este T.P. reúne investigaciones, documentos, archivos históricos
          y recursos audiovisuales.
        </p>

        <p>
          Seleccioná un país o una obra musical para consultar los materiales
          utilizados en esta investigación.
        </p>
      </section>

      <section className="bibliografia-seccion">
        <h2>Fuentes por país</h2>

        <div className="bibliografia-grid">
          {destinos.map((pais) => {
            const investigacion = investigaciones[pais.id];

            return (
              <FuentesDesplegables
                key={pais.id}
                icono={
                  <img
                    className="bibliografia-bandera"
                    src={`${import.meta.env.BASE_URL}imagenes/banderas/${pais.bandera}.svg`}
                    alt={`Bandera de ${pais.nombre}`}
                  />
                }
                titulo={pais.nombre}
                subtitulo={pais.ritmo}
                recursos={[
                  ...(investigacion?.fuentes || []),
                  ...(investigacion?.galeria?.enlaces || []),
                ]}
              />
            );
          })}
        </div>
      </section>

      <section className="bibliografia-seccion">
        <span className="bibliografia-etiqueta">
          EL REGRESO A NUESTRAS RAÍCES
        </span>

        <h2>Especial Chamamé</h2>

        <div className="bibliografia-especial">
          <FuentesDesplegables
            icono="🎼"
            titulo="Kilómetro 11"
            subtitulo="Historia, autores, letras e interpretaciones"
            recursos={[
              ...(kilometro11.fuentes || []),
              ...(kilometro11.autores || []),
              ...(kilometro11.letra?.versiones || []),
              ...(kilometro11.versiones || []),
            ]}
          />

          <FuentesDesplegables
            icono="🪗"
            titulo="El toro"
            subtitulo="Historia, autores y versiones musicales"
            recursos={[
              ...(eltoro.fuentes || []),
              ...(eltoro.autores || []),
              ...(eltoro.versiones || []),
            ]}
          />

          <FuentesDesplegables
            icono="🤍"
            titulo="El abrazo que cuenta historias"
            subtitulo="Música, danza y expresión corporal"
            recursos={especialChamame.observacion?.videos || []}
          />
        </div>
      </section>

      

      <footer className="bibliografia-cierre">
        <span>◆</span>

        

        <h3>Sofía Jimenez</h3>

        <small>Ritmos Latinoamericanos · 2026</small>
      </footer>
    </main>
  );
}
