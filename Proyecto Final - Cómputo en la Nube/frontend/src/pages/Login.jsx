import React, { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Login.css';
import socket from '../socket';
import NotifPopUp from '../components/NotifPopUp';
import { AuthContext } from '../components/AuthContext';

function Login() {
  useEffect(() => {
    socket.on('connect', () => {
      console.log('CONECTADO al servidor con Socket.io en LOGIN');
    });

    return () => {
      socket.off('connect');
    }
  }, []);

  const { setUsuario } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [contraseña, setContraseña] = useState('');
  const [mostrarNotificacion, setMostrarNotificacion] = useState(false);
  const navigate = useNavigate();

  const handleLoginExitoso = (datosUsuario) => {
    setUsuario(datosUsuario);
  };

  const iniciarSesion = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:4000/api/login', {
        email,
        contraseña
      }, { withCredentials: true });

      handleLoginExitoso(res.data.usuario);
      socket.emit('loginExitoso', res.data.usuario);
      setMostrarNotificacion(true);

      setTimeout(() => {
        setMostrarNotificacion(false);
        navigate('/');
      }, 2000);

    } catch (err) {
      console.error('Error al iniciar sesión:', err);
      alert('Datos incorrectos, por favor verifica tu correo y contraseña.');
    }
  };

  return (
    <div className="Login-contenido">
      {mostrarNotificacion && <NotifPopUp mensaje="¡Inicio de sesión exitoso!" tipo="success" />}
      
      <div className='Login-card'>
        <h1 className='Login-titulo'>Iniciar sesión</h1>
        <form onSubmit={iniciarSesion} className='Login-formulario'>
          <input className='correoInput' type="email" placeholder="Correo" value={email} onChange={e => setEmail(e.target.value)} required />
          <input className='contraInput' type="password" placeholder="Contraseña" value={contraseña} onChange={e => setContraseña(e.target.value)} required />
          <button className='Login-boton-local' type="submit">Ingresar</button>
        </form>
        <p className='Texto-registro'>¿No tienes una cuenta? <a href="/registro" className='Redir-regist'>¡Regístrate!</a></p>
      </div>
    </div>
  );
}

export default Login;