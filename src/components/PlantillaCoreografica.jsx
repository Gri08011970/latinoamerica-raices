import { useId } from "react";
import "../styles/coreografia.css";

function PlantillaCoreografica({ plantilla }) {
  const id = useId();

  if (!plantilla?.movimientos?.length) return null;

  return (
    <section className="plantilla-coreografica">
      <header className="plantilla-encabezado">
        <span>EXPRESIÓN CORPORAL</span>

        <h3>Plantilla coreográfica</h3>

        <p>{plantilla.descripcion}</p>
      </header>

      <div className="plantilla-cuadricula">
        {plantilla.movimientos.map((movimiento, i) => (
          <div className="plantilla-ficha" key={i}>
            <span className="plantilla-numero">
              {String(i + 1).padStart(2, "0")}
            </span>

            <h4>{movimiento.titulo}</h4>

            <svg
              viewBox="0 0 200 160"
              className="plantilla-diagrama"
              role="img"
              aria-label={movimiento.titulo}
            >
              <defs>
                <marker
                  id={`${id}-flecha-${i}`}
                  markerWidth="7"
                  markerHeight="7"
                  refX="6"
                  refY="3"
                  orient="auto"
                >
                  <path d="M0,0 L6,3 L0,6 Z" fill="#304C3C" />
                </marker>
              </defs>

              {/* Espacio de baile */}
              <rect
                x="10"
                y="10"
                width="180"
                height="140"
                rx="12"
                fill="#F3E8D0"
                stroke="#D6A13D"
                strokeDasharray="4 4"
              />

              {/* Trayectorias */}
              {movimiento.trayectorias?.map((ruta, j) => (
                <path
                  key={j}
                  d={ruta}
                  fill="none"
                  stroke="#304C3C"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  markerEnd={`url(#${id}-flecha-${i})`}
                />
              ))}

              {/* Sombrero opcional para el jarabe tapatío */}
              {movimiento.sombrero && (
                <g
                  transform={`translate(${movimiento.sombrero.x}, ${movimiento.sombrero.y})`}
                >
                  <ellipse
                    rx="19"
                    ry="10"
                    fill="#D6A13D"
                    stroke="#8B632B"
                    strokeWidth="1.5"
                  />

                  <ellipse
                    rx="9"
                    ry="6"
                    fill="#E8C77D"
                    stroke="#8B632B"
                    strokeWidth="1.5"
                  />

                  <path
                    d="M-8 2 Q0 6 8 2"
                    fill="none"
                    stroke="#B95335"
                    strokeWidth="2.5"
                  />
                </g>
              )}

              {/* Velas opcionales para la cumbia colombiana */}
              {movimiento.velas && (
                <g
                  transform={`translate(${movimiento.velas.x}, ${movimiento.velas.y})`}
                >
                  {[-5, 0, 5].map((x, k) => (
                    <g key={k} transform={`translate(${x}, 0)`}>
                      <rect
                        x="-2"
                        y="-3"
                        width="4"
                        height="15"
                        rx="1"
                        fill="#FFF9E8"
                        stroke="#B58A45"
                        strokeWidth="0.8"
                      />

                      <path
                        d="M0 -5 Q-6 -10 0 -17 Q6 -10 0 -5"
                        fill="#D6A13D"
                        stroke="#B95335"
                        strokeWidth="0.8"
                      />
                    </g>
                  ))}
                </g>
              )}

              {/* Pañuelos opcionales para la marinera norteña */}
              {movimiento.panuelos?.map((panuelo, k) => (
                <g key={k} transform={`translate(${panuelo.x}, ${panuelo.y})`}>
                  <path
                    d="M-12 -8 Q-5 -13 2 -8 Q9 -3 14 -8 L9 10 Q2 5 -5 10 L-12 -8 Z"
                    fill="#FFFFFF"
                    stroke="#B5A58A"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                  />

                  <path
                    d="M-5 -7 Q-2 0 -5 7 M4 -5 Q7 0 5 6"
                    fill="none"
                    stroke="#D8CDB9"
                    strokeWidth="1"
                  />
                </g>
              ))}

              {/* Bailarines vistos desde arriba */}
              {movimiento.bailarines.map((bailarin, j) => (
                <g
                  key={j}
                  transform={`translate(${bailarin.x}, ${bailarin.y}) rotate(${bailarin.rotacion || 0})`}
                >
                  <circle r="13" fill={j === 0 ? "#B95335" : "#287C78"} />

                  <path
                    d="M-7 -15 L0 -23 L7 -15 Z"
                    fill={j === 0 ? "#B95335" : "#287C78"}
                  />

                  <text
                    y="4"
                    textAnchor="middle"
                    fill="white"
                    fontSize="11"
                    fontWeight="bold"
                    transform={`rotate(${-(bailarin.rotacion || 0)})`}
                  >
                    {j === 0 ? "A" : "B"}
                  </text>
                </g>
              ))}
            </svg>

            <p>{movimiento.descripcion}</p>
          </div>
        ))}
      </div>

      <div className="plantilla-referencias">
        <span>
          <i className="referencia-a" />
          Bailarín A
        </span>

        <span>
          <i className="referencia-b" />
          Bailarín B
        </span>

        <span>➝ Dirección del movimiento</span>

        {plantilla.movimientos.some((movimiento) => movimiento.velas) && (
          <span>🕯️ Velas del cortejo</span>
        )}

        {plantilla.movimientos.some(
          (movimiento) => movimiento.panuelos?.length,
        ) && <span>🏳️ Pañuelos del cortejo</span>}
      </div>

      <p className="plantilla-aclaracion">
        {plantilla.aclaracion ||
          "Representación gráfica simplificada con fines didácticos."}
      </p>
    </section>
  );
}

export default PlantillaCoreografica;
