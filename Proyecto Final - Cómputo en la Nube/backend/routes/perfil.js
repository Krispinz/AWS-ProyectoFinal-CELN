const express = require('express');
const router = express.Router();

// Middleware para proteger ruta
function verificarAutenticado(req, res, next) {
    if (req.isAuthenticated()) return next();
    return res.status(401).json({ mensaje: 'No estás autenticado (carita triste)' });
}

// Ruta protegida
router.get('/', verificarAutenticado, (req, res) => {
    res.json(req.user);
});

module.exports = router;

/*
//prueba de ver perfil (solo si está autenticado o registrado)
app.get('/api/perfil', (req, res) => {
    if (!req.isAuthenticated()){
        res.json(req.user);
    } else {
        res.status(401).json({ mensaje: 'No estás autenticado (carita triste)' });
    }
});
*/
/*
router.get('/perfil', verificarAutenticado, (req, res) => {
    res.json(req.user);
});
*/