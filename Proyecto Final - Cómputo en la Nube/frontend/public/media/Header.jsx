import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './HeaderFooter.css';

function Header() {
  const location = useLocation();

  return (
    <header className="App-cabecera">
      <Link to="/" className="Cabecera-izquierda" style={{ textDecoration: 'none', color: 'inherit' }}>
        <img src="https://cdn.omnilife.com/public/uploads/images/portal/logos/omnilife/2025/OmnilifeMorado-ESP-25.svg" alt="Logo" className="App-logo" />
        <h6 className="leyenda-pagprincipal">Distribuidor Independiente</h6>
      </Link>
      <div className="Cabecera-derecha">
        <Link to="/catalog"><button className='Catalogo-boton'>Catálogo</button></Link>
        <Link to="/join"><button className='Unirse-boton'>Afíliese</button></Link>
        <Link to="/about-us"><button className='AboutUs-boton'>Quiénes somos</button></Link>
        {location.pathname !== "/login" && (
          <Link to="/login"><button className='Login-boton'>Iniciar sesión</button></Link>
        )}
      </div>
    </header>
  );
}

export default Header;