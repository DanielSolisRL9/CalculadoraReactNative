import { useState } from 'react';
 
const Formulario = () => {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [tipo, setTipo] = useState('Pregunta');
  const [comentario, setComentario] = useState('');
  const [enviado, setEnviado] = useState(false);
 
  const manejarCambioNombre = (event) => {
    setNombre(event.target.value);
  };
 
  const manejarCambioEmail = (event) => {
    setEmail(event.target.value);
  };
 
  const manejarCambioTipo = (event) => {
    setComentario(event.target.value);
  };
 
  const manejarCambioComentario = (event) => {
    setComentario(event.target.value);
  };
 
  const manejarSubmit = (event) => {
    event.preventDefault();
    setEnviado(true);
  };
 
  return (
    <div>
      {enviado ? (
        <div className="mensaje-exito">
          <h2>¡Gracias por enviar el formulario!</h2>
          <p>Nombre: {nombre}</p>
          <p>Email: {email}</p>
          <p>Tipo de comentario: {tipo}</p>
          <p>Comentario: {comentario}</p>
        </div>
      ) : (
        <form onSubmit={manejarSubmit}>
          <div style={styles.box}>
            <p>Preguntas o sugerencias</p>
          </div>
          <div style={styles.box}>
            <label htmlFor="nombre">Nombre: </label>
            <input
              type="text"
              id="nombre"
              value={nombre}
              onChange={manejarCambioNombre}
            />
          </div>
          <div style={styles.box}>
            <label htmlFor="email">Email: </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={manejarCambioEmail}
            />
          </div>
          <div style={styles.box}>
            <p>Su comentario es una pregunta o una sugerencia</p>
            <select value={tipo} onChange={manejarCambioTipo}>
              <option value="Pregunta">Pregunta</option>
              <option value="Sugerencia">Sugerencia</option>
            </select>
          </div>
          <div style={styles.box}>
            <label htmlFor="comentario">Comentario: </label>
            <textarea
              value={comentario}
              onChange={manejarCambioComentario}
            />
          </div>
          <button type="submit">Enviar</button>
        </form>
      )}
    </div>
  );
};
 
const styles = {
  box:{
    margin: '50px'
  }
}
 
export default Formulario;