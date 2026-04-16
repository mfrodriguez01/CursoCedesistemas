import React, { useState } from 'react'
import './App.css'
import { ContenidoPrincipal } from './components/ContenidoPrincipal';
import { Formulario } from './components/Formulario';
import { Grafica } from './components/Grafica';
import { Navegacion } from './components/Navegacion';
import { ValorActual } from './components/ValorActual';
import { Semaforo } from './components/Semaforo';
import Button from "./components/Button";
import Card from "./components/Card";
import { Carrito } from './components/Carrito';

function Principal() {


  const [twit, setTwit] = React.useState([]);
  const [texto, setTexto] = React.useState("");
  const esInvalido = texto.length === 0 || texto.length > 280;



  //Taller fin de semna
  const [visible, setVisible] = useState(false);

  return (
    <>
      <main>

        <Navegacion></Navegacion>


        <>
          <h1>Mi App Bonita 💗</h1>

          <Card
            titulo="Bienvenida"
            contenido="Esta es mi app mejorada con React"
          />

          <Button
            texto="Mostrar mensaje"
            onClick={() => setVisible(!visible)}
          />

          {visible && (
            <p style={{ textAlign: "center" }}>
              ✨ Hola, este mensaje aparece con React ✨
            </p>
          )}
        </>

        <ContenidoPrincipal></ContenidoPrincipal>

        <ValorActual></ValorActual>

        <Grafica></Grafica>

        <Semaforo></Semaforo>

      </main>
      <footer>

        <section id="Comentarios">

          <textarea id="Comentario" placeholder='¿Qué estás pensando?'
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
          />

          <button class="BtnPublicar" disabled={esInvalido} onClick={() => { setTwit([texto, ...twit]); setTexto("") }}>Publicar</button>

          <spam>{280 - texto.length}</spam>

          <ul class="contTwit">

            {
              twit.map((t, i) => <p class="twit" key={i}>{t}</p>)
            }

          </ul>
        </section>
      </footer>

    </>
  );
}

export default Principal


