function TarjetaContenido({
  icono,
  titulo,
  descripcion,
  color,
  onClick,
}) {
  return (
    <button
      type="button"
      className="tarjeta-contenido"
      style={{ "--color-seccion": color }}
      onClick={onClick}
    >
      <span
        className="tarjeta-icono"
        aria-hidden="true"
      >
        {icono}
      </span>

      <div className="tarjeta-textos">
        <h3>{titulo}</h3>
        <p>{descripcion}</p>
      </div>

      <span
        className="tarjeta-flecha"
        aria-hidden="true"
      >
        →
      </span>
    </button>
  );
}

export default TarjetaContenido;