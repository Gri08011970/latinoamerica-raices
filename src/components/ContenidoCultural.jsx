import { useState } from "react";
import SonidoInstrumento from "./SonidoInstrumento";
import "../styles/contenido.css";
import { useAudio } from "../context/AudioContext";

import ReproductorMusical from "./ReproductorMusical";

import PlantillaCoreografica from "./PlantillaCoreografica";
function ImagenCultural({ src, alt }) {
  const [error, setError] = useState(false);

  if (!src || error) {
    return (
      <div className="cultural-imagen-pendiente">
        <span>📷</span>
        <small>Imagen en preparación</small>
      </div>
    );
  }

  return (
    <img
      src={`${import.meta.env.BASE_URL}${src.replace(/^\/+/, "")}`}
      alt={alt}
      loading="lazy"
      onError={() => setError(true)}
    />
  );
}

function ContenidoCultural({ contenido }) {
  const { pausarParaExterno } = useAudio();

  if (!contenido) {
    return <div className="pais-provisional">Contenido en preparación.</div>;
  }

  return (
    <article className="contenido-cultural">
      {/* TÍTULO DE LA INVESTIGACIÓN */}

      <h2 className="cultural-titulo">{contenido.titulo}</h2>

      <div className="cultural-ornamento">◆ ◆ ◆</div>

      {/* TEXTOS */}

      {/* TEXTOS E IMAGEN DESTACADA */}

      {(contenido.parrafos || contenido.imagenDestacada) && (
        <div
          className={`cultural-introduccion ${
            contenido.imagenDestacada ? "cultural-introduccion-con-imagen" : ""
          }`}
        >
          {contenido.parrafos && (
            <div className="cultural-textos">
              {contenido.parrafos.map((parrafo, i) => (
                <p key={i}>{parrafo}</p>
              ))}
            </div>
          )}

          {contenido.imagenDestacada && (
            <figure className="cultural-imagen-destacada">
              <ImagenCultural
                key={contenido.imagenDestacada.imagen}
                src={contenido.imagenDestacada.imagen}
                alt={contenido.imagenDestacada.alt}
              />

              <figcaption>
                {contenido.imagenDestacada.descripcion}

                {contenido.imagenDestacada.credito && (
                  <small className="cultural-credito">
                    {contenido.imagenDestacada.credito}

                    {contenido.imagenDestacada.fuente && (
                      <>
                        {" · "}
                        <a
                          href={contenido.imagenDestacada.fuente}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Fuente
                        </a>
                      </>
                    )}
                  </small>
                )}
              </figcaption>
            </figure>
          )}
        </div>
      )}

      {/* EXPERIENCIA SONORA */}

      {contenido.musica && <ReproductorMusical musica={contenido.musica} />}

      {/* DATOS GEOGRÁFICOS */}

      {contenido.datos && (
        <div className="cultural-datos">
          {contenido.datos.map((dato, i) => (
            <div className="cultural-dato" key={i}>
              <span>{dato.etiqueta}</span>
              <strong>{dato.valor}</strong>
            </div>
          ))}
        </div>
      )}

      {/* INSTRUMENTOS Y VESTUARIO */}

      {contenido.elementos && (
        <div className="cultural-galeria">
          {contenido.elementos.map((elemento, i) => (
            <figure className="cultural-ficha" key={i}>
              <div className="cultural-ficha-imagen">
                <ImagenCultural
                  key={elemento.imagen}
                  src={elemento.imagen}
                  alt={elemento.nombre}
                />
              </div>

              <figcaption className="cultural-ficha-textos">
                {elemento.tipo && (
                  <span className="cultural-tipo">{elemento.tipo}</span>
                )}

                <h3>{elemento.nombre}</h3>

                <p>{elemento.descripcion}</p>

                {elemento.audio ? (
                  <SonidoInstrumento
                    ruta={`${import.meta.env.BASE_URL}${elemento.audio.replace(/^\/+/, "")}`}
                    nombre={elemento.nombre}
                    textoBoton={elemento.textoBoton}
                  />
                ) : elemento.audioExterno ? (
                  <a
                    className="cultural-audio-externo"
                    href={elemento.audioExterno}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => pausarParaExterno()}
                  >
                    <span className="cultural-audio-play">▶</span>
                    <span>Escuchar instrumento</span>
                    <span className="cultural-audio-flecha">↗</span>
                  </a>
                ) : null}
                {elemento.url && (
                  <a
                    className="enlace-modalidad"
                    href={elemento.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>  pausarParaExterno()} 
                  >
                    ▶ Escuchar esta modalidad
                  </a>
                )}

                {elemento.credito && (
                  <small className="cultural-credito">
                    {elemento.credito}

                    {elemento.fuente && (
                      <>
                        {" · "}
                        <a
                          href={elemento.fuente}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Fuente
                        </a>
                      </>
                    )}

                    {elemento.licencia && (
                      <>
                        {" · "}
                        <a
                          href={elemento.licencia}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Licencia
                        </a>
                      </>
                    )}
                  </small>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      )}

      {/* SECUENCIA COREOGRÁFICA */}

      {contenido.pasos && !contenido.plantilla && (
        <div className="cultural-coreografia">
          <h3>Secuencia coreográfica</h3>

          <div className="cultural-pasos">
            {contenido.pasos.map((paso, i) => (
              <div className="cultural-paso" key={i}>
                <span className="cultural-paso-numero">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <p>{paso}</p>
              </div>
            ))}
          </div>

          {contenido.aclaracion && (
            <p className="cultural-aclaracion">{contenido.aclaracion}</p>
          )}
        </div>
      )}

      {/* PLANTILLA COREOGRÁFICA */}

      {contenido.plantilla && (
        <PlantillaCoreografica plantilla={contenido.plantilla} />
      )}

      {/* VIDEOS Y RECURSOS AUDIOVISUALES */}

      {contenido.enlaces && (
        <div className="cultural-videos">
          {contenido.enlaces.map((enlace, i) => (
            <a
              key={i}
              className="cultural-video"
              href={enlace.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => pausarParaExterno()}
            >
              <div className="cultural-video-imagen">
                <ImagenCultural src={enlace.imagen} alt={enlace.nombre} />

                <span className="cultural-video-play">▶</span>
              </div>

              <div className="cultural-video-textos">
                <span className="cultural-video-categoria">
                  {enlace.categoria || "RECURSO AUDIOVISUAL"}
                </span>

                <h3>{enlace.nombre}</h3>

                <p>{enlace.descripcion}</p>

                <span className="cultural-video-accion">Ver video ↗</span>
              </div>
            </a>
          ))}
        </div>
      )}
    </article>
  );
}

export default ContenidoCultural;
