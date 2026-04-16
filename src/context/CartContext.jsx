import React, { createContext, useState } from 'react';

const CartContext = createContext();

function CartProvider({ children }) {

    const [cart, setCart] = useState([]);

    const addToCart = (producto) => {
        setCart([...cart, producto]);
    };

    return (
        <CartContext.Provider value={{ cart, addToCart }}>
            {children}
        </CartContext.Provider>
    );
}

export { CartContext, CartProvider };