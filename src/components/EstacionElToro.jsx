import especialChamame from "../data/investigaciones/especialChamame";

import { useAudio } from "../context/AudioContext";

import AutoresChamame from "./AutoresChamame";

function EstacionElToro() {
  const obra = especialChamame.eltoro;

  const { pausarParaExterno } = useAudio();

  return (
    <div className="km-investigacion toro-investigacion">
      <header className="km-portada toro-portada">
        <img
          src={`${import.meta.env.BASE_URL}imagenes/argentina/tarrago-ros.jpg`}
          alt="Tarragó Ros"
        />

        <div>
          <span className="especial-numero">
            LA FUERZA DEL CHAMAMÉ
          </span>

          <h2>{obra.titulo}</h2>

          <p>{obra.subtitulo}</p>

          <div className="km-ornamento">
            ───── ✦ ─────
          </div>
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
        <span className="especial-numero">
          01 · HISTORIA
        </span>

        <h3>Una melodía que invita al encuentro</h3>

        {obra.historia.map((parrafo, i) => (
          <p key={i}>{parrafo}</p>
        ))}
      </section>

      <section className="km-bloque">
        <span className="especial-numero">
          02 · EXPRESIÓN INSTRUMENTAL
        </span>

        <h3>Cuando la música habla sin palabras</h3>

        {obra.expresion.map((parrafo, i) => (
          <p key={i}>{parrafo}</p>
        ))}
      </section>

      <section className="km-bloque">
        <span className="especial-numero">
          03 · EXPERIENCIA MUSICAL
        </span>

        <h3>Un legado entre generaciones</h3>

        <p>
          Dos generaciones de músicos demuestran cómo una tradición puede conservar
          su esencia y renovar sus formas de expresión.
        </p>

        <div className="toro-legado">
          <span>LA TRADICIÓN</span>

          <div className="toro-legado-centro">
            <span>──────</span>
            <strong>🪗</strong>
            <span>──────</span>
          </div>

          <span>EL LEGADO</span>
        </div>

        <div className="km-versiones toro-versiones">
          {obra.versiones.map((version) => (
            <article
              className="km-version toro-version"
              key={version.numero}
            >
              <div className="km-version-portada">
                <img
                  src={`${import.meta.env.BASE_URL}${version.imagen.replace(
                    /^\/+/,
                    ""
                  )}`}
                  alt={version.titulo}
                  loading="lazy"
                />
              </div>

              <span className="km-version-etapa">
                {version.etapa}
              </span>

              <small>{version.tipo}</small>

              <h4>{version.titulo}</h4>

              <p>{version.descripcion}</p>

              <div className="km-observar">
                <strong>🎧 Escuchá </strong>

                <p>{version.observar}</p>
              </div>

              <a
                href={version.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => pausarParaExterno()}
              >
                {version.url.includes("results?search_query")
                  ? "↗ Buscar interpretación"
                  : "▶ Escuchar versión"}
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="toro-comparacion">
        <header className="toro-comparacion-encabezado">
          <span className="especial-numero">
            04 · ESCUCHAR, SENTIR Y COMPARAR
          </span>

          <h3>Dos obras, una misma identidad</h3>

          
        </header>

        <div className="toro-obras">
          <article className="toro-obra toro-obra-km">
            <span>🎙️</span>

            <small>LA VOZ DEL SENTIMIENTO</small>

            <h4>Kilómetro 11</h4>

            <p>Interpretación vocal</p>
          </article>

          <article className="toro-obra toro-obra-instrumental">
            <span>🪗</span>

            <small>LA FUERZA DEL RITMO</small>

            <h4>El toro</h4>

            <p>Interpretación instrumental</p>
          </article>
        </div>

        <div className="toro-tabla-contenedor">
          <table className="toro-tabla">
            <thead>
              <tr>
                <th scope="col">Aspecto</th>
                <th scope="col">Kilómetro 11</th>
                <th scope="col">El toro</th>
              </tr>
            </thead>

            <tbody>
              {obra.comparacion.map((fila) => (
                <tr key={fila.aspecto}>
                  <th scope="row">{fila.aspecto}</th>
                  <td>{fila.kilometro11}</td>
                  <td>{fila.eltoro}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="toro-reflexion">
          <span>✦</span>

          <h3>Una misma raíz</h3>

          <p>{obra.conclusion}</p>
        </div>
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

export default EstacionElToro;