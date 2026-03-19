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


function App() {

  
const [twit, setTwit] = React.useState([]);
const [texto, setTexto] = React.useState("");
const esInvalido = texto.length === 0 || texto.length > 280; 

//Carrito de compra 
const[carrito, setCarrito] = useState([
{nombre: "Manzanas", valor:5000, cantidad: 1}, 
{nombre: "Peras", valor:3000, cantidad: 1}
]);
const[pagado, setPagado] = useState(false);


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

      <section id= "Carrito">
        
            <h2>Tu Carrito</h2>
            {
              pagado ? (
                
              <>
                <p>Gracias por tu compra</p>

                 <button class="BtnPublicar" onClick={()=> {setPagado(false)} }>Volver</button>
             </>

              ):(             
                <>
                  <table id="ListaProductos" class="table">
                    <thead>
                        <th>Nombre</th>
                        <th>Valor</th>
                        <th>Cantidad</th>
                         <th>Accion</th>
                        
                    </thead>
                    <tbody>
                    {
                      carrito.map((t,i)=> <tr class="" key={t.nombre}>
                        <td>{t.nombre} </td>
                        <td>{t.valor} </td>
                        <td>{t.cantidad} </td>     
                        <td><button>+</button><button></button>-</td> 
                      </tr>)
                    }
                    </tbody>

                  </table> 

                  <>Total: {carrito.reduce((total,producto) => total + producto.valor, 0)   } </>
    

                
                  <button class="BtnPublicar" onClick={()=> {setPagado(true)} }>Pagar</button>
                </>)
            }              
                
     </section>

      <Semaforo></Semaforo>
          
    </main>
     <footer>
         
         <Formulario></Formulario>
         
          <section id= "Comentarios">

                <textarea id ="Comentario"  placeholder='¿Qué estás pensando?'
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                />

                <button class="BtnPublicar" disabled={esInvalido} onClick={()=> {setTwit([texto,...twit]); setTexto("") } }>Publicar</button>

                <spam>{280 - texto.length}</spam>

                <ul class="contTwit">

                  {
                    twit.map((t,i)=> <p class="twit" key={i}>{t}</p>)
                  }

                </ul> 
        </section>
     </footer>
     
    </>        
  );
}

export default App


