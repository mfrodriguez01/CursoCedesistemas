
function Select({ categorias, value, onChange }) {
    return (

        <select value={value} onChange={onChange}>
            <option value="defecto">Seleccione una categoría</option>
            {categorias.map((categoria) => (
                <option value={categoria}>
                    {categoria}
                </option>
            ))}
        </select>
    );
}
export default Select;

