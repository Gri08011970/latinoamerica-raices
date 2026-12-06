import { geoMercator, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import mundo from "world-atlas/countries-50m.json";

import { paises } from "../data/paises";

const territorios = feature(
  mundo,
  mundo.objects.countries
).features;

const proyeccion = geoMercator()
  .center([-75, -10])
  .scale(310)
  .translate([250, 320]);

const dibujar = geoPath(proyeccion);

function MapaLatinoamerica({
  onSeleccionar,
  paisActivo,
  onResaltar,
}) {
  return (
    <div className="mapa-contenedor">
      <svg
        viewBox="0 0 500 650"
        className="mapa-latinoamerica"
        aria-label="Mapa interactivo de Latinoamérica"
      >
        {territorios.map((territorio, index) => {
          const pais = paises.find(
            (item) => item.codigo === territorio.id
          );

          const seleccionado =
            pais && paisActivo === pais.id;

          return (
            <path
              key={territorio.id ?? index}
              d={dibujar(territorio)}
              fill={
                pais
                  ? pais.color
                  : "#D8C9AD"
              }
              stroke="#FFF9EF"
              strokeWidth={seleccionado ? 2 : 0.7}
              className={
                pais
                  ? `mapa-pais ${seleccionado ? "activo" : ""}`
                  : "mapa-territorio"
              }
              tabIndex={pais ? 0 : undefined}
              role={pais ? "button" : undefined}
              aria-label={
                pais
                  ? `${pais.nombre}: ${pais.ritmo}`
                  : undefined
              }
              onMouseEnter={() =>
                pais && onResaltar(pais.id)
              }
              onMouseLeave={() =>
                pais && onResaltar(null)
              }
              onFocus={() =>
                pais && onResaltar(pais.id)
              }
              onBlur={() =>
                pais && onResaltar(null)
              }
              onClick={() =>
                pais && onSeleccionar(pais)
              }
              onKeyDown={(event) => {
                if (
                  pais &&
                  (event.key === "Enter" ||
                    event.key === " ")
                ) {
                  event.preventDefault();
                  onSeleccionar(pais);
                }
              }}
            >
              {pais && (
                <title>
                  {pais.nombre} — {pais.ritmo}
                </title>
              )}
            </path>
          );
        })}
      </svg>

      <p className="mapa-ayuda">
        Seleccioná un país para descubrir su cultura.
      </p>
    </div>
  );
}

export default MapaLatinoamerica;