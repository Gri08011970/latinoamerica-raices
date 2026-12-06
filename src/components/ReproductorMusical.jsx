
import { useAudio } from "../context/AudioContext";
import "../styles/audio.css";

function ReproductorMusical({ musica }) {
  const {
    instrumentoActivo,
    reproducirInstrumento,
    
  } = useAudio();

  const ruta = `${import.meta.env.BASE_URL}${musica.audio.replace(/^\/+/, "")}`;

  const reproduciendo = instrumentoActivo === ruta;

 

  return (
    <section className="musical-experiencia">
      <span className="musical-etiqueta">
        EXPERIENCIA SONORA
      </span>

      <h3>{musica.titulo}</h3>

      <p>{musica.descripcion}</p>

      <div className="musical-reproductor">
        <button
          type="button"
          className="musical-play"
          onClick={() => reproducirInstrumento(ruta)}
          aria-label={
            reproduciendo
              ? "Detener música"
              : "Reproducir música"
          }
        >
          {reproduciendo ? "■" : "▶"}
        </button>

        <div className="musical-informacion">
          <strong>{musica.nombre}</strong>

          <span>
            {reproduciendo
              ? "Reproduciendo..."
              : musica.duracion}
          </span>
        </div>

        <div
          className={`audio-ondas ${
            reproduciendo ? "activas" : ""
          }`}
          aria-hidden="true"
        >
          {Array.from({ length: 9 }, (_, i) => (
            <span
              key={i}
              style={{
                animationDelay: `${i * 0.12}s`,
              }}
            />
          ))}
        </div>
      </div>

      <small className="musical-creditos">
        {musica.credito}

        {musica.fuente && (
          <>
            {" · "}
            <a
              href={musica.fuente}
              target="_blank"
              rel="noopener noreferrer"
            >
              Fuente
            </a>
          </>
        )}
      </small>
    </section>
  );
}

export default ReproductorMusical;