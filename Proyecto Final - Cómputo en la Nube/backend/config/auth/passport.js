const LocalStrategy = require('passport-local').Strategy;
const usuarioImportado = require('../../models/usuario');

function configPassport(passport){
    passport.use(new LocalStrategy({
        usernameField: 'email',
        passwordField: 'contraseña'
    }, async (email, contraseña, done) => {
        const usuarioEncontrado = await usuarioImportado.findOne({ email });
        if (!usuarioEncontrado) return done(null, false, { mensaje: 'Usuario no encontrado (carita triste)' });

        const esValida = await usuarioEncontrado.verificarContraseña(contraseña);
        if (!esValida) return done(null, false, { mensaje: 'Contraseña incorrecta (carita triste)' });

        return done(null, usuarioEncontrado);
    }));

    passport.serializeUser((usuario, done) => {
        done(null, usuario.id);
    });

    passport.deserializeUser(async (id, done) => {
        const usuario = await usuarioImportado.findById(id);
        done(null, usuario);
    });
}

module.exports = configPassport;

//Todo esto es para idenfificar al usuario con su correo y contraseña