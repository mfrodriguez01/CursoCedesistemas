import React, { useState } from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Principal from "./Principal";
import { Formulario } from './components/Formulario';
import { Carrito } from './components/Carrito';
import { Productos } from './components/Productos';
import { DetalleProducto } from './components/DetalleProducto';
import { CartProvider } from './context/CartContext';
import { PrivateRoute } from './components/PrivateRoute';
import { CompraBitcoin } from './components/CompraBitcoin';

function App() {

    const [isLogged, setIsLogged] = useState(false);

    return (
        <CartProvider>

            <BrowserRouter>

                <button onClick={() => setIsLogged(true)}>
                    Login
                </button>

                <button onClick={() => setIsLogged(false)}>
                    Logout
                </button>
                <Routes>
                    <Route path="/" element={<Principal />} />
                    <Route path="/Formulario" element={<Formulario />} />
                    <Route path="/CompraBitcoin" element={<CompraBitcoin />} />
                    <Route
                        path="/Carrito"
                        element={
                            <PrivateRoute isLogged={isLogged}>
                                <Carrito />
                            </PrivateRoute>
                        }
                    />                <Route path="/Productos" element={<Productos />} />
                    <Route path="/product/:id" element={<DetalleProducto />} />
                    <Route path="*" element={<p>Página No Encontrada</p>} />
                </Routes>
            </BrowserRouter>
        </CartProvider>
    );
}

export default App; 
