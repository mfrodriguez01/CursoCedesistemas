
import { NavLink } from "react-router-dom";

function Navegacion() {
  return (
    <>
      <nav className="navegacion">

        <NavLink to="/">Principal</NavLink>
        <NavLink to="/Formulario">Formulario</NavLink>
        <NavLink to="/CompraBitcoin">BTC</NavLink>
        <NavLink to="/Carrito">Carrito</NavLink>
        <NavLink to="/Productos">Productos</NavLink>

      </nav>
    </>
  );
}

export { Navegacion }


