const mongoose = require('mongoose');

const AfiliacionSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  email: { type: String, required: true },
  telefono: { type: String, required: true },
  mensaje: { type: String },
  fecha: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Afiliacion', AfiliacionSchema);