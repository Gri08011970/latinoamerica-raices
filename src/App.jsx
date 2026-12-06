import { useState } from "react";

import Inicio from "./pages/Inicio";
import Viaje from "./pages/Viaje";
import Pais from "./pages/Pais";

import {
  AudioProvider,
  useAudio,
} from "./context/AudioContext";

function Aplicacion() {
  const [pantalla, setPantalla] = useState("inicio");

  const [paisSeleccionado, setPaisSeleccionado] =
    useState(null);

  const { iniciarAmbiente, detenerTodo } = useAudio();

  function navegar(destino) {
    if (destino !== "pais") {
      detenerTodo();
    }

    setPantalla(destino);
    window.scrollTo(0, 0);
  }

  function seleccionarPais(pais) {
    setPaisSeleccionado(pais);

    iniciarAmbiente(
  `${import.meta.env.BASE_URL}audio/${pais.id}/ambiental.mp3`
);

    navegar("pais");
  }

  if (pantalla === "inicio") {
    return (
      <Inicio
        onComenzar={() => navegar("viaje")}
      />
    );
  }

  if (pantalla === "viaje") {
    return (
      <Viaje
        onVolver={() => navegar("inicio")}
        onSeleccionar={seleccionarPais}
      />
    );
  }

  return (
    <Pais
      key={paisSeleccionado.id}
      pais={paisSeleccionado}
      onVolver={() => navegar("viaje")}
    />
  );
}

function App() {
  return (
    <AudioProvider>
      <Aplicacion />
    </AudioProvider>
  );
}

export default App;