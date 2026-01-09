import React from 'react';
import { Link } from 'react-router-dom';
import '../App.css'; // Importa los estilos globales

const Layout = ({ children }) => {
  return (
    <div className='App-contenedor'>
      <header className='App-cabecera'>
        <div className='Cabecera-izquierda'>
          <Link to="/">
            <img
              src="https://cdn.omnilife.com/public/uploads/images/portal/logos/omnilife/2025/OmnilifeMorado-ESP-25.svg"
              alt="Logo"
              className='App-logo'
            />
          </Link>
          <h6 className='leyenda-pagprincipal'>Distribuidor Independiente</h6>
        </div>
        <div className='Cabecera-derecha'>
          <Link to="/catalog"><button className='Catalogo-boton'>Catálogo</button></Link>
          <Link to="/join"><button className='Unirse-boton'>Afíliese</button></Link>
          <Link to="/about-us"><button className='AboutUs-boton'>Información sobre este sitio</button></Link>
          <Link to="/login"><button className='Login-boton'>Iniciar sesión</button></Link>
        </div>
      </header>

      <main className='App-principal'>
        {children}
      </main>

      <footer className='App-pie'>
        <p className='App-pie-contenido'>© 2025 Proyecto de la Facultad de Informática Culiacán - Paradigmas de Programación </p>
        <p className='App-pie-contenido'>
          Para más información, leer la sección de <Link to="/about-us" className='InfoSobEstSit'>Información sobre este sitio</Link>.
        </p>
      </footer>
    </div>
  );
};

export default Layout;