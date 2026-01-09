const mongoose = require('mongoose');

function conectarDB() {
    mongoose.connect('mongodb://localhost:27017/usuarios', {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    })
        .then(() => console.log('ÉXITO al enlazar base de datos'))
        .catch(err => console.error('ERROR al enlazar base de datos:', err));
}

module.exports = conectarDB;