import GuardaArtesanal from "../components/GuardaArtesanal";
import consigna from "../data/consigna";
import "../styles/guiaViaje.css";

export default function CorrespondenciaConsigna({
  onVolver,
}) {
  function renderizarRequisito(item) {
    return (
      <article
        className="consigna-tarjeta"
        key={item.id}
      >
        <div className="consigna-numero">
          {item.id}
        </div>

        <div className="consigna-contenido">
          <h3>{item.requisito}</h3>

          <div className="consigna-ubicacion">
            <span>DÓNDE ENCONTRARLO</span>
            <p>{item.ubicacion}</p>
          </div>

          <p className="consigna-descripcion">
            {item.descripcion}
          </p>
        </div>
      </article>
    );
  }

  return (
    <main className="guia-pagina">
      <GuardaArtesanal />

      <div className="guia-contenedor">
        <button
          className="guia-volver"
          onClick={onVolver}
        >
          ← Volver a la portada
        </button>

        <header className="guia-encabezado">
          <span className="guia-etiqueta">
            ORGANIZACIÓN DEL TRABAJO PRÁCTICO
          </span>

         
        </header>

        

        <section className="consigna-grupo">
          <header className="consigna-grupo-titulo">
            <span>🌎</span>
            <h2>Investigación </h2>
          </header>

          <div className="consigna-grid">
            {consigna
              .filter(
                (item) =>
                  !item.especial && item.id !== "19"
              )
              .map(renderizarRequisito)}
          </div>
        </section>

        <section className="consigna-grupo">
          <header className="consigna-grupo-titulo">
            <span>🪗</span>
            <h2>Argentina — Especial Chamamé</h2>
          </header>

          <div className="consigna-grid">
            {consigna
              .filter((item) => item.especial)
              .map(renderizarRequisito)}
          </div>
        </section>

        <section className="consigna-grupo">
          <header className="consigna-grupo-titulo">
            <span>📚</span>
            <h2>Documentación de la investigación</h2>
          </header>

          <div className="consigna-grid">
            {consigna
              .filter((item) => item.id === "19")
              .map(renderizarRequisito)}
          </div>
        </section>

        <footer className="guia-cierre">
          
          <p>
            Trabajo práctico · Ritmos Latinoamericanos
          </p>

          <span className="guia-firma">
            Sofía Jimenez
          </span>

          <button
            className="guia-comenzar"
            onClick={onVolver}
          >
            ← Regresar a la portada
          </button>
        </footer>
      </div>

      <GuardaArtesanal />
    </main>
  );
}