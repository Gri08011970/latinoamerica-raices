function LineaTiempoChamame({ versiones }) {
  const primerAnio = versiones[0].anio;
  const ultimoAnio = versiones[versiones.length - 1].anio;
  const recorrido = ultimoAnio - primerAnio;

  return (
    <section className="chamame-tiempo">
      <header className="chamame-tiempo-encabezado">
        <span className="especial-numero">
          UNA MELODÍA A TRAVÉS DEL TIEMPO
        </span>

        <h3>{recorrido} años de historia musical</h3>

        <p>
          Tres generaciones, una melodía, una misma raíz.
        </p>
      </header>

      <div className="chamame-tiempo-grafico">
        <div className="chamame-tiempo-linea" />

        {versiones.map((version) => (
          <div
            key={version.numero}
            className="chamame-tiempo-punto"
            style={{
              left: `${
                ((version.anio - primerAnio) / recorrido) * 100
              }%`,
            }}
          >
            <span className="chamame-tiempo-circulo" />
            <strong>{version.anio}</strong>
          </div>
        ))}
      </div>

      <div className="chamame-tiempo-ornamento">
        ─────── ✦ ───────
      </div>
    </section>
  );
}

export default LineaTiempoChamame;