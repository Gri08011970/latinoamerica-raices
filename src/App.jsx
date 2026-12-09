import { useState } from "react";

import Inicio from "./pages/Inicio";
import Viaje from "./pages/Viaje";
import Pais from "./pages/Pais";
import GuiaViaje from "./pages/GuiaViaje";
import CorrespondenciaConsigna from "./pages/CorrespondenciaConsigna";
import Bibliografia from "./pages/Bibliografia";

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
        onGuia={() => navegar("guia")}
        onConsigna={() => navegar("consigna")}
        onBibliografia={() => navegar("bibliografia")}
      />
    );
  }

  if (pantalla === "guia") {
    return (
      <GuiaViaje
        onVolver={() => navegar("inicio")}
        onComenzar={() => navegar("viaje")}
      />
    );
  }

  if (pantalla === "consigna") {
    return (
      <CorrespondenciaConsigna
        onVolver={() => navegar("inicio")}
      />
    );
  }

if (pantalla === "bibliografia") {
  return (
    <Bibliografia
      onVolver={() => navegar("inicio")}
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

  if (pantalla === "pais" && paisSeleccionado) {
    return (
      <Pais
        key={paisSeleccionado.id}
        pais={paisSeleccionado}
        onVolver={() => navegar("viaje")}
      />
    );
  }

  return (
    <Inicio
      onComenzar={() => navegar("viaje")}
      onGuia={() => navegar("guia")}
      onConsigna={() => navegar("consigna")}
      onBibliografia={() => navegar("bibliografia")}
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