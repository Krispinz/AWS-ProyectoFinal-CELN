const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const usuarioSchema = new mongoose.Schema({
    nombre: { type: String, required: true},
    email: { type: String, unique: true, required: true},
    contraseña: { type: String, required: true }
});

//módulo de encriptación de la contraseña
usuarioSchema.pre('save', async function(next) {
    if (!this.isModified('contraseña')) return next();
    this.contraseña = await bcrypt.hash(this.contraseña, 10);
    next();
})

//método para verificar la contraseña
usuarioSchema.methods.verificarContraseña = function(contraseña) {
    return bcrypt.compare(contraseña, this.contraseña);
};

module.exports = mongoose.model('usuario', usuarioSchema);