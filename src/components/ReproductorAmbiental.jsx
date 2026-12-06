import { useAudio } from "../context/AudioContext";
import "../styles/audio.css";

function ReproductorAmbiental({ pais }) {
  const {
    musicaActiva,
    volumen,
    setVolumen,
    alternarAmbiente,
    instrumentoActivo,
  } = useAudio();

  const reproduciendo = musicaActiva && !instrumentoActivo;

  return (
    <aside className="audio-ambiental">
      <div className="audio-superior">
        <button
          type="button"
          className="audio-play"
          onClick={alternarAmbiente}
          aria-label={
            musicaActiva
              ? "Pausar música ambiental"
              : "Activar música ambiental"
          }
          title={
            musicaActiva
              ? "Pausar música"
              : "Activar música"
          }
        >
          {musicaActiva ? "Ⅱ" : "▶"}
        </button>

        <div className="audio-informacion">
          <span className="audio-etiqueta">
            PAISAJE SONORO · {pais.nombre.toUpperCase()}
          </span>

          <strong>{pais.ritmo}</strong>

          <span className="audio-estado">
            {instrumentoActivo
              ? "Escucha musical en curso"
              : musicaActiva
                ? "Música ambiental"
                : "Música pausada"}
          </span>
        </div>

        <div
          className={`audio-ondas ${
            reproduciendo ? "activas" : ""
          }`}
          aria-hidden="true"
        >
          {Array.from({ length: 7 }, (_, i) => (
            <span
              key={i}
              style={{
                animationDelay: `${i * 0.12}s`,
              }}
            />
          ))}
        </div>
      </div>

      <div className="audio-volumen">
        <span aria-hidden="true">
          {volumen === 0 ? "🔇" : "🔉"}
        </span>

        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volumen}
          aria-label="Volumen de música ambiental"
          onChange={(e) =>
            setVolumen(Number(e.target.value))
          }
        />

        <span className="audio-porcentaje">
          {Math.round(volumen * 100)}%
        </span>
      </div>
    </aside>
  );
}

export default ReproductorAmbiental;