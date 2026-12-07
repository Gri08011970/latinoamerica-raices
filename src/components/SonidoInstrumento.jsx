import { useAudio } from "../context/AudioContext";
import "../styles/audio.css";

export default function SonidoInstrumento({
  ruta,
  nombre,
  textoBoton = "Escuchar instrumento",
}) {
  const {
    instrumentoActivo,
    reproducirInstrumento,
  } = useAudio();

  if (!ruta) return null;

  const reproduciendo = instrumentoActivo === ruta;

  return (
    <button
      type="button"
      className={`sonido-instrumento ${
        reproduciendo ? "reproduciendo" : ""
      }`}
      onClick={() => reproducirInstrumento(ruta)}
      aria-label={
        reproduciendo
          ? `Detener sonido de ${nombre}`
          : `Escuchar ${nombre}`
      }
      aria-pressed={reproduciendo}
    >
      <span className="sonido-icono">
        {reproduciendo ? "■" : "▶"}
      </span>

      <span>
        {reproduciendo
          ? "Detener sonido"
          : textoBoton}
      </span>

      <span className="sonido-ondas" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
        <i />
      </span>
    </button>
  );
}