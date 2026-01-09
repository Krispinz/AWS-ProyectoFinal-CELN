import React, { useContext } from 'react';
import { AuthContext } from '../components/AuthContext';
import { Navigate } from 'react-router-dom';

function Comentarios() {
    const { usuario } = useContext(AuthContext);

    if (!usuario){
        return <Navigate to="/login" replace />
    }

    return (
        <div className='Comentarios-contenedor'>
            <h1>¡Envía tus comentarios!</h1>
            <form className='Comentarios-formulario'>
                <textarea placeholder='Escribe tus comentarios, quejas, sugerencias u opiniones aquí...' required />
                <button type='submit'>Enviar comentarios</button>
            </form>
        </div>
    );
}

export default Comentarios;