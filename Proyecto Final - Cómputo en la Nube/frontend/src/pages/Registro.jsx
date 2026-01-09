import React, { useEffect, useState } from 'react';
import axios from 'axios';
import socket from '../socket';
import './Registro.css';
import { useNavigate } from 'react-router-dom';
import NotifPopUp from '../components/NotifPopUp';

function Registro() {
  const navigate = useNavigate();
  const [nombreUsuario, setNombreUsuario] = useState('');
  const [emailUsuario, setEmailUsuario] = useState('');
  const [contraseñaUsuario, setContraseñaUsuario] = useState('');
  const [registroExitoso, setRegistroExitoso] = useState(false);
    const [error, setError] = useState('');
    const [cargando, setCargando] = useState(false);

  useEffect(() => {
    socket.on('connect', () => {
      console.log('CONECTADO al servidor con Socket.io en REGISTRO');
    });
    return () => {
      socket.off('connect');
    };
  }, []);

  const registrar = async (e) => {
    e.preventDefault();
    setError('');
    setCargando(true);
    try {
      const res = await axios.post('http://localhost:4000/api/registro', {
        nombre: nombreUsuario,
        email: emailUsuario,
        contraseña: contraseñaUsuario,
      }, { withCredentials: true });

      setRegistroExitoso(true);
      socket.emit('registro_exitoso', { mensaje: '¡Registro exitoso!' });

      setTimeout(() => {
        setRegistroExitoso(false);
        setCargando(false);
        navigate('/');
      }, 2000);
    } catch (err) {
      setCargando(false);
      const mensajeError = err.response?.data?.mensaje || err.message || 'Error al registrar usuario';
      setError(mensajeError);
      console.error('Error al registrar usuario: ', err);
    }
  };

  return (
    <div className="Registro-contenedor">
      {registroExitoso && <NotifPopUp mensaje="¡Registro exitoso!" tipo="success" />}

      <div className="Login-card">
        <h1 className="Login-titulo">Crear cuenta</h1>
        {error && <div style={{ color: 'red', marginBottom: '10px', textAlign: 'center' }}>{error}</div>}
        <form onSubmit={registrar} className="Login-formulario">
          <input
            type="text"
            placeholder="Nombre"
            value={nombreUsuario}
            onChange={(e) => setNombreUsuario(e.target.value)}
            required
            disabled={cargando}
          />
          <input
            type="email"
            placeholder="Correo electrónico"
            value={emailUsuario}
            onChange={(e) => setEmailUsuario(e.target.value)}
            required
            disabled={cargando}
          />
          <input
            type="password"
            placeholder="Contraseña"
            value={contraseñaUsuario}
            onChange={(e) => setContraseñaUsuario(e.target.value)}
            required
            disabled={cargando}
          />
          <button type="submit" className="Login-boton-local">
            {cargando ? 'Registrando...' : 'Registrarse'}
          </button>
        </form>
        <p className="Texto-registro">
          ¿Ya tienes una cuenta?{' '}
          <a href="/login" className="Redir-regist">
            Iniciar sesión
          </a>
        </p>
      </div>
    </div>
  );
}

export default Registro;