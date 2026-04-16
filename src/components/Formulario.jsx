import { Navegacion } from './Navegacion';

function Formulario() {
  return (
    <>

      <Navegacion></Navegacion>

      <section id="Formulario" >
        <h2>Escribe tu dudas</h2>

        <form>
          <label>Nombre: </label>  <input type="text" /> <br /><br />
          <label>Email: </label>   <input type="email" /> <br /><br />
          <label>Celular: </label>   <input type="tel" /> <br /><br />
          <button class="btEnviar" type="submit" >Enviar</button>
        </form>
      </section>
    </>
  );
}

export { Formulario }

