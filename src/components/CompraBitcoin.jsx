import { Navegacion } from './Navegacion';

function CompraBitcoin() {
    return (
        <>

            <Navegacion></Navegacion>

            <section id="InfoSaldo" >
                <div>
                    <h2>Saldo en Dolares</h2>
                    <p>$ 0.00</p>
                </div>

                <div>
                    <h2>Saldo en BTC</h2>
                    <p>0.00000000 BTC</p>
                </div>
            </section>

            <section id="Operacion" >
                <div>
                    <h2>Invensión (USD)</h2>
                    <input type="number" placeholder="Monto en dolares" />
                    <h2>Precio Actual BTC</h2>
                    <input type="number" placeholder="" />


                    <button>Comprar</button>
                </div>

            </section>
        </>
    );
}

export { CompraBitcoin }

