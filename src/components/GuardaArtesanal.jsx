function GuardaArtesanal() {
  const colores = [
    "#B95335",
    "#D6A13D",
    "#287C78",
    "#F4E6CE",
  ];

  return (
    <div className="guarda-artesanal" aria-hidden="true">
      <svg
        viewBox="0 0 1200 40"
        preserveAspectRatio="xMidYMid slice"
      >
        <rect width="1200" height="40" fill="#304C3C" />

        {Array.from({ length: 30 }, (_, i) => (
          <g key={i} transform={`translate(${i * 40}, 0)`}>
            <path
              d="M0 20 L20 2 L40 20 L20 38 Z"
              fill={colores[i % colores.length]}
            />

            <path
              d="M10 20 L20 11 L30 20 L20 29 Z"
              fill="#304C3C"
            />

            <circle
              cx="20"
              cy="20"
              r="3"
              fill={colores[(i + 1) % colores.length]}
            />
          </g>
        ))}

        <rect width="1200" height="2" fill="#D6A13D" />

        <rect
          y="38"
          width="1200"
          height="2"
          fill="#D6A13D"
        />
      </svg>
    </div>
  );
}

export default GuardaArtesanal;