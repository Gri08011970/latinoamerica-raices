import especialChamame from "../data/investigaciones/especialChamame";
import ObservacionChamame from "./ObservacionChamame";

function EstacionMiHuella() {
  const creacion = especialChamame.creacion;

  return (
    <div className="huella-investigacion">
      
      <section className="huella-reflexiones">
        <span className="especial-numero">
          01 ·PERSONAL
        </span>

        <h3>Lo que me dejó el chamamé</h3>

              {/* OBSERVACIÓN DE LAS DANZAS */}

      <ObservacionChamame />

        <div className="huella-reflexiones-grid">
          {creacion.reflexiones.map((reflexion) => (
            <article
              key={reflexion.id}
              className="huella-reflexion"
            >
              <span className="huella-icono">
                {reflexion.icono}
              </span>

              <h4>{reflexion.titulo}</h4>

              <p>{reflexion.texto}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="huella-creacion">
        <span className="especial-numero">
          02 · CREACIÓN
        </span>

        <h3>Mi propio chamamé</h3>

        <div className="huella-inspiracion">
          <small>INSPIRADA EN :</small>

          <strong>
            {creacion.composicion.obraInspiradora}
          </strong>

          <p>{creacion.composicion.justificacion}</p>
        </div>

        <article className="huella-manuscrito">
          <span className="huella-manuscrito-etiqueta">
            COMPOSICIÓN ORIGINAL
          </span>

          <h3>{creacion.composicion.titulo}</h3>

          <div className="huella-ornamento">
            ─────── ✦ ───────
          </div>

          <div className="huella-versos">
            <small>ESTROFA</small>

            {creacion.composicion.estrofa.map(
              (verso, i) => (
                <p key={i}>{verso}</p>
              )
            )}
          </div>

          <div className="huella-separador">✦</div>

          <div className="huella-versos huella-estribillo">
            <small>ESTRIBILLO</small>

            {creacion.composicion.estribillo.map(
              (verso, i) => (
                <p key={i}>{verso}</p>
              )
            )}
          </div>

          <div className="huella-firma">
            

            <strong>{creacion.autora}</strong>
          </div>
        </article>
      </section>

      
    </div>
  );
}

export default EstacionMiHuella;