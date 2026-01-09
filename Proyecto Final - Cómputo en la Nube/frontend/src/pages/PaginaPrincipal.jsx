import React from 'react';
import { Link } from 'react-router-dom';
import './PaginaPrincipal.css'

function PaginaPrincipal() {
  return (
    <div className='App-contenedor'>
      <header className='App-cabecera'></header>
      <main className='App-principal'>
        <div className='App-contenido'>
    <h1>¡Bienvenido!</h1>
  </div>

  <p className='p-subtitulo'>Descubre porqué somos gente que cuida a la gente</p>

  <div className='contenido-seccion'>
    <div className='texto-contenido'>
      <p>
        En Omnilife, nos encanta poder ayudar a las personas a cumplir sus objetivos. Ya sea si quieres corregir un problema de salud, mejorar tu estilo de vida o crecer económicamente, con Omnilife, lo puedes conseguir.<br /><br />
        Gracias a nuestros productos de la mejor calidad y a nuestro modelo de negocio, hemos ayudado a millones de personas en todo el mundo a alcanzar sus metas y mejorar su calidad de vida.<br /><br />
        Si estás interesado en unirte a nuestra comunidad, generar más ingresos, viajar alrededor del mundo y formar un patrimonio estable, te invitamos a registrarte y descubrir todo lo que Omnilife puede ofrecerte.<br /><br />
        Desde productos de salud y bienestar hasta oportunidades de negocio, tenemos algo para todos.
        Comienza a crecer y transformar tu vida con Omnilife. ¡Afíliate hoy mismo y comienza tu viaje hacia el éxito!
      </p>
    </div>
    <div className='imagen-contenedor'>
      <img className='imagen-contenido' src="https://vivaelnetworking.com/wp-content/uploads/2019/03/DYCpf2sVAAAobvk-1024x768.jpg" alt="RallyOmnilife2023CDMX" />
    </div>
  </div>
</main>
      <footer className='App-pie'>
        <p className='App-pie-contenido' >© 2025 Proyecto de la Facultad de Informática Culiacán - Paradigmas de Programación </p>
        <p className='App-pie-contenido'>Para más información, leer la sección de <Link to="/about-us" className='InfoSobEstSit'>Información sobre este sitio</Link>.</p>
      </footer>
    </div>
  );
}

export default PaginaPrincipal;