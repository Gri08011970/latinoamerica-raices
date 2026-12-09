import "../styles/contenido.css";

function FuentesCulturales({ fuentes }) {
  if (!fuentes?.length) return null;

  return (
    <details className="cultural-fuentes">
      <summary>
        <span className="cultural-fuentes-icono">📚</span>

        <div>
          <strong>Fuentes y créditos</strong>

          <small>
            Recursos utilizados para la investigación y la realización de esta sección del Trabajo Práctico.
          </small>
        </div>
      </summary>

      <div className="cultural-fuentes-lista">
        {fuentes.map((fuente, i) => (
          <div className="cultural-fuente" key={i}>
            {fuente.url ? (
              <a
                href={fuente.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {fuente.nombre} ↗
              </a>
            ) : (
              <strong>{fuente.nombre}</strong>
            )}

            {fuente.descripcion && (
              <p>{fuente.descripcion}</p>
            )}
          </div>
        ))}
      </div>
    </details>
  );
}

export default FuentesCulturales;