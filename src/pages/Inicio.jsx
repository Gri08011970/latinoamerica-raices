import GuardaArtesanal from "../components/GuardaArtesanal";
import "../styles/inicio.css";
import "../styles/guiaViaje.css";

function Inicio({ onComenzar, onGuia, onConsigna, onBibliografia }) {
  return (
    <main className="inicio">
      <GuardaArtesanal />

      <section className="inicio-contenido">
        <header className="inicio-institucion">
          <p>Escuela de Educación Secundaria N.º 50</p>
          <span>Trabajo práctico · Ritmos latinoamericanos</span>
        </header>

        <div className="inicio-presentacion">
          

          <h1>LATINOAMÉRICA</h1>

          <h2>Al ritmo de nuestras raíces</h2>

          <div className="inicio-ornamento">
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>

        </div>

        <nav className="inicio-accesos" aria-label="Guías del trabajo práctico">
          <p className="inicio-accesos-titulo">
            PROFE... LEÉ ESTO ANTES DE COMENZAR EL RECORRIDO POR EL TRABAJO PRÁCTICO
          </p>

          <button className="inicio-acceso" onClick={onGuia}>
            <span className="inicio-acceso-icono">🧭</span>

            <span className="inicio-acceso-texto">
              <strong>Guía </strong>

              <small>Cómo recorrer todo el contenido.</small>
            </span>

            <span aria-hidden="true">→</span>
          </button>

          <button className="inicio-acceso" onClick={onConsigna}>
            <span className="inicio-acceso-icono">📋</span>

            <span className="inicio-acceso-texto">
              <strong>Correspondencia con la consigna</strong>

              <small>Dónde encontrar cada contenido solicitado.</small>
            </span>

            <span aria-hidden="true">→</span>
          </button>
          <button
            className="inicio-acceso inicio-acceso-bibliografia"
            onClick={onBibliografia}
          >
            <span className="inicio-acceso-icono">📚</span>

            <span className="inicio-acceso-texto">
              <strong>Bibliografía y créditos</strong>

              <small>Las fuentes que acompañan esta investigación.</small>
            </span>

            <span aria-hidden="true">→</span>
          </button>
        </nav>

        <div className="inicio-partida">
          <button className="inicio-boton" onClick={onComenzar}>
            Comenzar 
            <span aria-hidden="true">→</span>
          </button>
        </div>

        <footer className="inicio-datos">
          <p className="inicio-alumna">Sofía Jimenez</p>

          <p>5.º A · Turno Tarde · 2026</p>

          <div className="inicio-separador" />

          <p>Práctica de Conjuntos Vocales e Instrumentales</p>

          <p>Profesora: Daniela Certo</p>
        </footer>
      </section>

      <GuardaArtesanal />
    </main>
  );
}

export default Inicio;
