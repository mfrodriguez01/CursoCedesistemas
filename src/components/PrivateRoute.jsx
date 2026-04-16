import React from 'react'
import { Navigate } from 'react-router-dom'

function PrivateRoute({ children, isLogged }) {

    if (!isLogged) {
        return <Navigate to="/" />;
    }

    return children;
}

export { PrivateRoute }