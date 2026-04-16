import React from 'react'
import { useParams } from 'react-router-dom'
import useFetch from '../useFetch'
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

function DetalleProducto() {

    const { id } = useParams();
    const { data, loading, error } = useFetch(`https://fakestoreapi.com/products/${id}`);
    const { addToCart } = useContext(CartContext);


    if (loading) return <p>Cargando producto...</p>;
    if (error) return <p>Error: {error.message}</p>;

    return (
        <div>
            <h2>{data.title}</h2>
            <img src={data.image} width="200" />
            <p>{data.description}</p>
            <h3>${data.price}</h3>
            <p>Categoría: {data.category}</p>
            <button onClick={() => addToCart(data)}>
                Añadir a Carrito
            </button>
        </div>
    );
}

export { DetalleProducto }