import GuardaArtesanal from "../components/GuardaArtesanal";
import "../styles/inicio.css";

function Inicio({ onComenzar }) {
  return (
    <main className="inicio">
      <GuardaArtesanal />

      <section className="inicio-contenido">
        <header className="inicio-institucion">
          <p>Escuela de Educación Secundaria N.º 50</p>
          <span>Trabajo práctico · Ritmos latinoamericanos</span>
        </header>

        <div className="inicio-presentacion">
          <p className="inicio-etiqueta">
            UN VIAJE MUSICAL Y CULTURAL
          </p>

          <h1>LATINOAMÉRICA</h1>

          <h2>Al ritmo de nuestras raíces</h2>

          <div className="inicio-ornamento">
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>

          <p className="inicio-frase">
            La música nos cuenta de dónde venimos.
            <br />
            La danza nos invita a sentirlo.
          </p>

          <p className="inicio-descripcion">
            Seis países, seis ritmos y un recorrido
            por las tradiciones musicales y culturales
            de nuestra Latinoamérica.
          </p>

          <button
            className="inicio-boton"
            onClick={onComenzar}
          >
            Comenzar el viaje
            <span aria-hidden="true">→</span>
          </button>
        </div>

        <footer className="inicio-datos">
          <p className="inicio-alumna">
            Sofía Jimenez
          </p>

          <p>5.º A · Turno Tarde · 2026</p>

          <div className="inicio-separador" />

          <p>
            Práctica de Conjuntos Vocales e Instrumentales
          </p>

          <p>Profesora: Daniela Certo</p>
        </footer>
      </section>

      <GuardaArtesanal />
    </main>
  );
}

export default Inicio;