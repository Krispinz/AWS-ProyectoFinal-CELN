import React from 'react';
import './Info.css';

function Info() {
  return (
    <div className="Info-contenedor">
      <main className="Info-principal">
        <div className="Info-contenido">
          <h1>Información sobre este sitio</h1>
          <p>Este sitio fue desarrollado como parte del proyecto final de la materia Paradigmas de Programación.</p>
          <p>El objetivo es proporcionar una plataforma para que los usuarios puedan registrarse, iniciar sesión y explorar un catálogo de productos. El registro e inicio de sesión funciona como una manera de registrarse como Cliente Admirable.</p>
          <p>El proyecto incluye funcionalidades de registro, inicio de sesión y un catálogo de productos, todo implementado utilizando React para el frontend y Node.js con Express para el backend. Establece conexión a una base de datos de MongoDB donde se almacenan el registro y datos de los usuarios, con correo electrónico legible y contraseña encriptada.</p>
          <p>El sitio también utiliza Socket.io para manejar la comunicación en tiempo real, permitiendo una experiencia más interactiva.</p>

          <h3>¿Por qué Omnilife?</h3>
          <p>Se puede apreciar que la página está altamente inspirada en la empresa mexicana Omnilife. Se escogió este tema ya que uno de los miembros del equipo trabaja como distribuidor independiente, y al equipo le pareció interesante crear una página relacionada a ello. Esta página está inspirada en muchas otras páginas funcionales de distribuidores independientes. También está inspirada en el <a href='https://empresario.omnilife.com/mx/sinaloa/culiacan/4563862rbc/crispin-ruiz-bueno/omnilife' target='_blank' rel='noopener noreferrer'>sitio web oficial de Omnilife</a>.</p>

          <p><em>Esta página web es solo un proyecto escolar y un prototipo. Todo lo que se ve aquí está utilizado con fines académicos.</em></p>

          <h4>Miembros del equipo:</h4>
          <ul>
            <li>Mendoza Morales Jesús Arturo</li>
            <li>Ruiz Bueno Crispín Alejandro</li>
          </ul>
        </div>
      </main>
    </div>
  );
}

export default Info;