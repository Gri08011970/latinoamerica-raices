export default function AutoresChamame({
  autores = [],
  pausarParaExterno,
}) {
  if (!autores.length) return null;

  return (
    <section className="autores-chamame">
      <header className="autores-encabezado">
        <span className="especial-numero">
          LOS PROTAGONISTAS 
        </span>

        <h3>Detrás de cada melodía</h3>

        <p>
          Dos talentos.
        </p>

        
      </header>

      <div className="autores-grid">
        {autores.map((autor) => (
          <article
            className="autor-tarjeta"
            key={autor.id}
          >
            <div className="autor-imagen">
              <img
                src={`${import.meta.env.BASE_URL}${autor.imagen.replace(/^\/+/, "")}`}
                alt={autor.nombre}
                loading="lazy"
              />
            </div>

            <div className="autor-contenido">
              <span className="autor-rol">
                {autor.rol}
              </span>

              <h4>{autor.nombre}</h4>

              <p className="autor-nombre-completo">
                {autor.nombreCompleto}
              </p>

              <div className="autor-nacimiento">
                <span>📅 {autor.nacimiento}</span>
                <span>📍 {autor.lugar}</span>
              </div>

              <p className="autor-biografia">
                {autor.biografia}
              </p>

              <div className="autor-legado">
                <span>SU LEGADO</span>
                <p>{autor.legado}</p>
              </div>

              <div className="autor-fuente">
                <small>{autor.fuente}</small>

                <a
                  href={autor.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={pausarParaExterno}
                >
                  ↗ Consultar biografía
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}