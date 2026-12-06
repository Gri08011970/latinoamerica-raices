import { createContext, useContext, useEffect, useRef, useState } from "react";

const AudioContext = createContext(null);

export function AudioProvider({ children }) {
  const ambienteRef = useRef(null);
  const instrumentoRef = useRef(null);
  const sonidoActivoRef = useRef(null);
  const habilitadoRef = useRef(false);
  const reanudarExternoRef = useRef(false);

  const [musicaActiva, setMusicaActiva] = useState(false);
  const [volumen, setVolumen] = useState(0.2);
  const [instrumentoActivo, setInstrumentoActivo] = useState(null);

  useEffect(() => {
    const ambiente = new Audio();
    ambiente.loop = true;
    ambiente.volume = 0.2;

    const instrumento = new Audio();
    instrumento.volume = 0.85;

    ambienteRef.current = ambiente;
    instrumentoRef.current = instrumento;

    return () => {
      ambiente.pause();
      instrumento.pause();
      ambienteRef.current = null;
      instrumentoRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (ambienteRef.current) {
      ambienteRef.current.volume = volumen;
    }
  }, [volumen]);

  useEffect(() => {
  async function reanudarAlRegresar() {
    if (document.visibilityState !== "visible") return;
    if (!document.hasFocus()) return;
    if (!reanudarExternoRef.current) return;

    reanudarExternoRef.current = false;

    if (!habilitadoRef.current) return;
    if (sonidoActivoRef.current) return;

    try {
      await ambienteRef.current?.play();
      setMusicaActiva(true);
    } catch (error) {
      console.error("Error al reanudar música:", error);
      habilitadoRef.current = false;
      setMusicaActiva(false);
    }
  }

  window.addEventListener("focus", reanudarAlRegresar);

  document.addEventListener(
    "visibilitychange",
    reanudarAlRegresar
  );

  return () => {
    window.removeEventListener("focus", reanudarAlRegresar);

    document.removeEventListener(
      "visibilitychange",
      reanudarAlRegresar
    );
  };
}, []);

  async function iniciarAmbiente(ruta) {
    const audio = ambienteRef.current;
    if (!audio) return;

    audio.pause();
    audio.src = ruta;

    habilitadoRef.current = true;

    try {
      await audio.play();
      setMusicaActiva(true);
    } catch (error) {
      console.error("Error de audio ambiental:", ruta, error);
      habilitadoRef.current = false;
      setMusicaActiva(false);
    }
  } 

  function detenerAmbiente() {
    habilitadoRef.current = false;
    ambienteRef.current?.pause();
    setMusicaActiva(false);
  }

  async function alternarAmbiente() {
    const audio = ambienteRef.current;
    if (!audio) return;

    if (habilitadoRef.current) {
      detenerAmbiente();
      return;
    }

    habilitadoRef.current = true;

    if (sonidoActivoRef.current) {
      setMusicaActiva(true);
      return;
    }

    try {
      await audio.play();
      setMusicaActiva(true);
    } catch {
      habilitadoRef.current = false;
      setMusicaActiva(false);
    }
  }

  function detenerInstrumento(reanudar = true) {
    const audio = instrumentoRef.current;

    if (audio) {
      audio.pause();
      audio.currentTime = 0;
      audio.onended = null;
      audio.onerror = null;
    }

    sonidoActivoRef.current = null;
    setInstrumentoActivo(null);

    if (reanudar && habilitadoRef.current) {
      ambienteRef.current?.play().catch(() => {
        habilitadoRef.current = false;
        setMusicaActiva(false);
      });
    }
  }

  async function reproducirInstrumento(ruta) {
    const audio = instrumentoRef.current;
    if (!audio) return;

    if (sonidoActivoRef.current === ruta) {
      detenerInstrumento();
      return;
    }

    detenerInstrumento(false);
    ambienteRef.current?.pause();

    audio.src = ruta;
    sonidoActivoRef.current = ruta;
    setInstrumentoActivo(ruta);

    audio.onended = () => detenerInstrumento();
    audio.onerror = () => detenerInstrumento();

    try {
      await audio.play();
    } catch {
      if (sonidoActivoRef.current === ruta) {
        detenerInstrumento();
      }
    }
  }

  function pausarParaExterno() {
  reanudarExternoRef.current = habilitadoRef.current;

  detenerInstrumento(false);
  ambienteRef.current?.pause();

  setMusicaActiva(false);
}

  function detenerTodo() {
     reanudarExternoRef.current = false;
    detenerAmbiente();
    detenerInstrumento(false);
  }

  return (
    <AudioContext.Provider
      value={{
        musicaActiva,
        volumen,
        setVolumen,
        instrumentoActivo,
        iniciarAmbiente,
        detenerAmbiente,
        alternarAmbiente,
        reproducirInstrumento,
        detenerInstrumento,
        detenerTodo,
        pausarParaExterno,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio() {
  const contexto = useContext(AudioContext);

  if (!contexto) {
    throw new Error("useAudio debe utilizarse dentro de AudioProvider");
  }

  return contexto;
}
