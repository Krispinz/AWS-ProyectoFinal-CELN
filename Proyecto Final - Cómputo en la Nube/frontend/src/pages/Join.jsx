import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../components/AuthContext';
import NotifPopUp from '../components/NotifPopUp';
import './Login.css';

function Join() {
  const { usuario } = useContext(AuthContext);
  const navigate = useNavigate();

  const [datos, setDatos] = useState({
    nombre: '',
    email: '',
    telefono: '',
    pais: '',
  });

  const [mostrarNotificacion, setMostrarNotificacion] = useState(false);
  const [mensajeNotificacion, setMensajeNotificacion] = useState('');
  const [tipoNotificacion, setTipoNotificacion] = useState('success');

  useEffect(() => {
    if (!usuario) {
      navigate('/login');
    } else {
      setDatos(prev => ({
        ...prev,
        nombre: usuario.nombre,
        email: usuario.email,
      }));
    }
  }, [usuario, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDatos(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:4000/api/join', datos, { withCredentials: true });
      setMensajeNotificacion('ÉXITO al enviar los datos.');
      setTipoNotificacion('success');
      setMostrarNotificacion(true);
      setDatos(prev => ({
        ...prev,
        telefono: '',
        pais: '',
      }));
    } catch (error) {
      console.error(error);
      setMensajeNotificacion('ERROR al enviar los datos.');
      setTipoNotificacion('error');
      setMostrarNotificacion(true);
    }

    setTimeout(() => setMostrarNotificacion(false), 2500);
  };

  return (
    <div className="Login-contenido">
      {mostrarNotificacion && <NotifPopUp mensaje={mensajeNotificacion} tipo={tipoNotificacion} />}

      <div className="Login-card">
        <h1 className="Login-titulo">Formulario de Afiliación</h1>
        <form onSubmit={handleSubmit} className="Login-formulario">
          <input type="text" value={datos.nombre} disabled />
          <input type="email" value={datos.email} disabled />
          <input type="text" name="telefono" placeholder="Teléfono" value={datos.telefono} onChange={handleChange} required />
          <input type="text" name="pais" placeholder="País" value={datos.pais} onChange={handleChange} required />
          <button className="Login-boton-local" type="submit">Enviar datos</button>
        </form>
      </div>
    </div>
  );
}

export default Join;