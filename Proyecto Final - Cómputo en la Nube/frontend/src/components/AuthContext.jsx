import React, { createContext, useEffect, useState } from 'react';
import axios from 'axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    const verificarSesion = async () => {
      try {
        const res = await axios.get('http://localhost:4000/api/perfil', {withcredentials: true});
        if (res.data.usuario){
          setUsuario(res.data.usuario);
        }
      } catch (err) {
        console.log('No hay sesión activa.');
      }
    };

    verificarSesion();
  }, []);

  return (
    <AuthContext.Provider value={{ usuario, setUsuario }}>
      {children}
    </AuthContext.Provider>
  );
};