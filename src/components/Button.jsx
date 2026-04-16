function Button({ texto, onClick }) {
  return (
    <button className="btEnviar" onClick={onClick}>
      {texto}
    </button>
  );
}

export default Button;

