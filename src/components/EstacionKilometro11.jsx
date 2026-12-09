import especialChamame from "../data/investigaciones/especialChamame";

import { useAudio } from "../context/AudioContext";

import LineaTiempoChamame from "./LineaTiempoChamame";

import AutoresChamame from "./AutoresChamame";

function EstacionKilometro11() {
  const obra = especialChamame.kilometro11;

  const { pausarParaExterno } = useAudio();

  return (
    <div className="km-investigacion">
      <header className="km-portada">
        <img
          src={`${import.meta.env.BASE_URL}imagenes/argentina/cocomarola.jpg`}
          alt="Tránsito Cocomarola"
        />

        <div>
          <span className="especial-numero">UNA OBRA QUE HIZO HISTORIA</span>

          <h2>{obra.titulo}</h2>

          <p>{obra.subtitulo}</p>

          <div className="km-ornamento">───── ✦ ─────</div>
        </div>
      </header>

      <div className="km-ficha">
        {obra.ficha.map((dato) => (
          <article key={dato.etiqueta}>
            <span>{dato.etiqueta}</span>
            <strong>{dato.valor}</strong>
          </article>
        ))}
      </div>

            {/* BIOGRAFÍAS DE LOS AUTORES */}

      <AutoresChamame
        autores={obra.autores}
        pausarParaExterno={pausarParaExterno}
      />

      <section className="km-bloque">
        <span className="especial-numero">01 · </span>

        <h3>La historia detrás de la melodía</h3>

        {obra.historia.map((parrafo, i) => (
          <p key={i}>{parrafo}</p>
        ))}
      </section>

            {/* LETRA ORIGINAL */}

      {obra.letra && (
        <section className="km-letra">
          

          <h3>{obra.letra.titulo}</h3>

          <p className="km-letra-subtitulo">
            {obra.letra.subtitulo}
          </p>

         

          <div className="km-letra-autores">
            <p>
              <strong>Letra:</strong> {obra.letra.autor}
            </p>

            <p>
              <strong>Música:</strong> {obra.letra.compositor}
            </p>
          </div>

          <div className="km-letra-grid">
            {obra.letra.versiones.map((version) => (
              <article
                key={version.id}
                className="km-letra-tarjeta"
              >
                <span className="km-letra-documento">
                  📜
                </span>

                <h4>{version.titulo}</h4>

                <p>{version.descripcion}</p>

                <a
                  href={version.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={pausarParaExterno}
                  className="km-letra-enlace"
                >
                  ↗ Leer letra completa
                </a>
              </article>
            ))}
          </div>

          <div className="km-letra-reflexion">
            <h4>Dos lenguas</h4>

            <p>{obra.letra.reflexion}</p>
          </div>

          <small className="km-letra-fuente">
            Fuente: {obra.letra.fuente}
          </small>
        </section>
      )}

      <section className="km-bloque">
        <span className="especial-numero">02 ·</span>

        <h3>¿Qué cuenta esta canción?</h3>

        {obra.significado.map((parrafo, i) => (
          <p key={i}>{parrafo}</p>
        ))}
      </section>

      <section className="km-bloque">
        <span className="especial-numero">03 · </span>

        <h3>Diferentes interpretaciones de la misma canción</h3>

        <p>
          Cada artista expresa
          su propia sensibilidad a través de una misma composición.
        </p>
        <LineaTiempoChamame versiones={obra.versiones} />

        <div className="km-versiones">
          {obra.versiones.map((version) => (
            <article className="km-version" key={version.numero}>
              <div className="km-version-portada">
                <img
                  src={`${import.meta.env.BASE_URL}${version.imagen.replace(
                    /^\/+/,
                    "",
                  )}`}
                  alt={`Portada de ${version.titulo}`}
                  loading="lazy"
                />

                <span className="km-version-anio">{version.anio}</span>
              </div>

              <span className="km-version-etapa">{version.etapa}</span>

              <small>{version.tipo}</small>

              <h4>{version.titulo}</h4>

              <p>{version.descripcion}</p>

              <div className="km-observar">
                <strong>🎧 Para escuchar</strong>
                <p>{version.observar}</p>
              </div>

              <a
                href={version.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => pausarParaExterno()}
              >
                ▶ Escuchar versión
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="km-comparacion">
        <span className="especial-numero">04 · </span>

        <h3>Diferentes voces de una misma raíz</h3>

        <p>{obra.comparacion}</p>
      </section>

      <section className="km-fuentes">
        <h3>Fuentes consultadas</h3>

        {obra.fuentes.map((fuente) => (
          <a
            key={fuente.url}
            href={fuente.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => pausarParaExterno()}
          >
            ↗ {fuente.nombre}
          </a>
        ))}
      </section>
    </div>
  );
}

export default EstacionKilometro11;
