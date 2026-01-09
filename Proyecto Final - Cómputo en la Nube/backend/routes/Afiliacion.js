const express = require('express');
const router = express.Router();
const Afiliacion = require('../models/AfiliacionDB');
const verificarAutenticacion = require('../middleware/verificarAutenticacion');

router.post('/join', verificarAutenticacion, async (req, res) => {
  try {
    const { nombre, email, telefono, mensaje } = req.body;

    const nuevaAfiliacion = new Afiliacion({
      nombre,
      email,
      telefono,
      mensaje
    });

    await nuevaAfiliacion.save();

    res.status(201).json({ mensaje: 'Datos de afiliación guardados exitosamente' });
  } catch (err) {
    console.error('Error al guardar la afiliación:', err);
    res.status(500).json({ error: 'Error al guardar la afiliación' });
  }
});

module.exports = router;