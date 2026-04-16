import React from 'react'
import { Navegacion } from './Navegacion'
import useFetch from '../useFetch'
import { Link } from 'react-router-dom';

function Productos() {

    const { data, loading, error } = useFetch("https://fakestoreapi.com/products");

    if (loading) return <p>Cargando...</p>;
    if (error) return <p>Error: {error.message}</p>;

    return (
        <>
            <Navegacion />

            <section id="Carrito">
                <h2>Productos</h2>

                <div>
                    {
                        data.map((producto) => (
                            <div className="TrProductos" key={producto.id}>
                                <h4>{producto.title}</h4>
                                <h5>${producto.price}</h5>
                                <img src={producto.image} width="100" />
                                <Link to={`/product/${producto.id}`}>
                                    <button>Ver Más</button>
                                </Link>
                            </div>
                        ))
                    }
                </div>

                <button className="BtnPublicar">Comprar</button>
            </section>
        </>
    );
}

export { Productos }