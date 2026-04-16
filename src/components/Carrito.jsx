import React, { useState, useContext } from 'react'
import { Navegacion } from './Navegacion';
import { CartContext } from '../context/CartContext';

function Carrito() {

    const [pagado, setPagado] = useState(false);
    const { cart } = useContext(CartContext);

    const total = cart.reduce((acc, producto) => acc + producto.price, 0);

    return (
        <>
            <Navegacion />

            <section id="Carrito">

                <h2>Tu Carrito</h2>

                {
                    pagado ? (
                        <>
                            <p>Gracias por tu compra</p>
                            <button className="BtnPublicar" onClick={() => setPagado(false)}>
                                Volver
                            </button>
                        </>
                    ) : (
                        <>
                            <table id="ListaProductos" className="table">
                                <thead>
                                    <tr>
                                        <th>Nombre</th>
                                        <th>Valor</th>
                                        <th>Cantidad</th>
                                        <th>Acción</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        cart.map((producto, i) => (
                                            <tr key={i}>
                                                <td>{producto.title}</td>
                                                <td>${producto.price}</td>
                                                <td>1</td>
                                                <td>
                                                    <button>+</button>
                                                    <button>-</button>
                                                </td>
                                            </tr>
                                        ))
                                    }
                                </tbody>
                            </table>

                            <h3>Total: ${total}</h3>

                            <button className="BtnPublicar" onClick={() => setPagado(true)}>
                                Pagar
                            </button>
                        </>
                    )
                }

            </section>
        </>
    );
}

export { Carrito }