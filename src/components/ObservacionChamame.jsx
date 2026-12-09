import especialChamame from "../data/investigaciones/especialChamame";
import { useAudio } from "../context/AudioContext";

export default function ObservacionChamame() {
  const { pausarParaExterno } = useAudio();

  const contenido = especialChamame.observacion;

  if (!contenido) return null;

  return (
    <section className="observacion-chamame">
      {/* ENCABEZADO */}

      <header className="observacion-encabezado">
        <span className="especial-numero">
          OBSERVACIÓN Y EXPRESIÓN CORPORAL
        </span>

        <h3>{contenido.titulo}</h3>

        <p className="observacion-subtitulo">
          {contenido.subtitulo}
        </p>

        <div className="observacion-ornamento">
          ─────── ✦ ───────
        </div>

        <p className="observacion-introduccion">
          {contenido.introduccion}
        </p>
      </header>

      {/* GALERÍA AUDIOVISUAL */}

      <div className="observacion-videos">
        {contenido.videos.map((video) => (
          <article
            key={video.id}
            className={`observacion-video ${
              video.destacada
                ? "observacion-destacada"
                : ""
            }`}
            style={{
              "--video-color": video.color,
            }}
          >
            <div className="observacion-video-imagen">
              <img
                src={`${import.meta.env.BASE_URL}${video.imagen.replace(/^\/+/, "")}`}
                alt={video.titulo}
                loading="lazy"
              />

              {video.destacada && (
                <span className="observacion-distincion">
                  ✦ Selección especial
                </span>
              )}
            </div>

            <div className="observacion-video-contenido">
              <span className="observacion-categoria">
                {video.categoria}
              </span>

              <h4>{video.obra}</h4>

              <h5>{video.titulo}</h5>

              <p>{video.descripcion}</p>

              <a
                href={video.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={pausarParaExterno}
                className="observacion-enlace"
              >
                ▶ Ver interpretación
              </a>
            </div>
          </article>
        ))}
      </div>

      {/* ASPECTOS DE LA DANZA */}

      <div className="observacion-bloque">
        <h3>Aprender sobre la danza</h3>

        <p className="observacion-bajada">
          Cuatro aspectos para comprender la danza.
        </p>

        <div className="observacion-aspectos">
          {contenido.aspectos.map((aspecto) => (
            <article
              key={aspecto.id}
              className="observacion-aspecto"
            >
              <span className="observacion-icono">
                {aspecto.icono}
              </span>

              <h4>{aspecto.titulo}</h4>

              <p>{aspecto.texto}</p>
            </article>
          ))}
        </div>
      </div>

      {/* COMPARACIÓN */}

      <div className="observacion-bloque">
        <h3>Dos obras con diferentes emociones</h3>

        <p className="observacion-bajada">
          Una misma tradición, distintas maneras
          de sentirla.
        </p>

        <div className="observacion-tabla-contenedor">
          <table className="observacion-tabla">
            <thead>
              <tr>
                <th>Aspecto</th>
                <th>Kilómetro 11</th>
                <th>El toro</th>
              </tr>
            </thead>

            <tbody>
              {contenido.comparacion.map((fila) => (
                <tr key={fila.aspecto}>
                  <th scope="row">{fila.aspecto}</th>
                  <td>{fila.kilometro11}</td>
                  <td>{fila.eltoro}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* REFLEXIÓN PERSONAL */}

      <article className="observacion-personal">
        <span className="observacion-personal-etiqueta">
          Punto 9. Reflexión PERSONAL
        </span>

        
        <h3>{contenido.miradaPersonal.titulo}</h3>

        <div className="observacion-ornamento">
          ─────── ✦ ───────
        </div>

        {contenido.miradaPersonal.parrafos.map(
          (parrafo, index) => (
            <p key={index}>{parrafo}</p>
          )
        )}

        <footer className="observacion-firma">
          {contenido.miradaPersonal.autora}
        </footer>
      </article>
    </section>
  );
}