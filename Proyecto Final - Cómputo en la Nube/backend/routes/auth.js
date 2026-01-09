const express = require('express');
const router = express.Router();
const usuario = require('../models/usuario');
const passport = require('passport');

//registro de usuarios
router.post('/registro', async (req, res) => {
    const { nombre, email, contraseña } = req.body;
    try {
            // Validar que los campos no estén vacíos
            if (!nombre || !email || !contraseña) {
                return res.status(400).json({ mensaje: 'Todos los campos son requeridos' });
            }
        
            // Validar formato de email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                return res.status(400).json({ mensaje: 'El email no es válido' });
            }

            const nuevoUsuario = new usuario({
            nombre,
            email,
            contraseña
        });
        await nuevoUsuario.save();
        res.json({ mensaje: 'Usuario registrado con éxito (carita feliz).' });
    } catch (error){
            if (error.code === 11000) {
                res.status(400).json({ mensaje: 'El email ya está registrado' });
            } else {
                res.status(400).json({ mensaje: error.message || 'Error al registrar usuario' });
            }
    }
});

//inicio de sesión
router.post('/login', passport.authenticate('local'), (req, res) => {
    res.json({ mensaje: 'Sesión iniciada exitosamente (carita feliz).', usuario: req.user });
});

module.exports = router;