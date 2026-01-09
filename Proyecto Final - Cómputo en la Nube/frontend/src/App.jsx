import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Outlet, useNavigate } from 'react-router-dom';
import PaginaPrincipal from './pages/PaginaPrincipal';
import Registro from './pages/Registro';
import Login from './pages/Login';
import Info from './pages/Info';
import Catalog from './pages/Catalog';
import Join from './pages/Join';
import Comentarios from './pages/Comentarios';
import './App.css';
import { AuthContext } from './components/AuthContext';
import axios from 'axios';

function LayoutGlobal() {
  const { usuario, setUsuario } = React.useContext(AuthContext);
  const navigate = useNavigate();

  const cerrarSesion = async () => {
    try {
      await axios.post('http://localhost:4000/api/logout', {}, { withCredentials: true});
    } catch (err) {
      console.error('Error al cerrar sesión:', err);
    }
    setUsuario(null);
    navigate('/');
  }

  return (
    <div className='App-contenedor'>
      <header className='App-cabecera'>
        <div className='Cabecera-izquierda'>
          <Link to="/">
            <img src="https://cdn.omnilife.com/public/uploads/images/portal/logos/omnilife/2025/OmnilifeMorado-ESP-25.svg" alt="Logo" className='App-logo' />
          </Link>
          <h6 className='leyenda-pagprincipal'>Distribuidor Independiente</h6>
        </div>
        <div className='Cabecera-derecha'>
          <Link to="/catalog"><button className='Catalogo-boton'>Catálogo</button></Link>
          <Link to="/join"><button className='Unirse-boton'>Afíliese</button></Link>
          <Link to="/about-us"><button className='AboutUs-boton'>Información sobre este sitio</button></Link>

          {!usuario ? (
            <Link to="/login"><button className='Login-boton'>Iniciar sesión</button></Link>
          ) : (
            <>
              <span style={{ color: 'white', alignSelf: 'center' }}>Hola, {usuario.nombre}</span>
              <button className='Logout-boton' onClick={cerrarSesion}>Cerrar sesión</button>
            </>
          )}
        </div>
      </header>

      
      <main className='App-principal'>
        <Outlet />
      </main>

      <footer className='App-pie'>
        <p className='App-pie-contenido'>© 2025 Proyecto de la Facultad de Informática Culiacán - Paradigmas de Programación</p>
        <p className='App-pie-contenido'>
          Para más información, leer la sección de <Link to="/about-us" className='InfoSobEstSit'>Información sobre este sitio</Link>.
        </p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route element={<LayoutGlobal />}>
          <Route path="/" element={<PaginaPrincipal />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="/login" element={<Login />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/join" element={<Join />} />
          <Route path="/about-us" element={<Info />} />
          <Route path="/comentarios" element={<Comentarios />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;