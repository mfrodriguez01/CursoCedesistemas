import { useState } from "react";


function TransaccionBTC({ Valor, categoria, index, eliminarTransaccion }) {
    return (

        <div className="tarea">
            <div>
                <p>{Valor}</p>
                <p>{categoria}</p>
            </div>

            <button className="btEliminar" onClick={() => eliminarTransaccion(index)}>X</button>

        </div>
    );
}

export default TransaccionBTC;

