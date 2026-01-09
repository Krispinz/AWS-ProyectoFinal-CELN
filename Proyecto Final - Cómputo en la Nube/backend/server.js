//Este archivo hace que el backend (directorio donde uso como servidor) funcione correctamente, donde se conecta a componentes, como passport, el middleware y la base de datos
//Importaciones IMPORTANTES de dependencias necesarias para el funcionamiento del servidor
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const passport = require('passport');

const conectarDB = require('./config/database');
const configMiddleware = require('./middleware');
const configSocket = require('./socket');
const configPassport = require('./config/auth/passport');
const afiliacionRoutes = require('./routes/afiliacion');

const { config } = require('process');

const authRoutes = require('./routes/auth');
const perfilRoutes = require('./routes/perfil');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: { origin: 'http://localhost:3000', methods: ['GET', 'POST'], credentials: true }});

//conectar a la base de datos (en MongoDB)
conectarDB();

//middleware y passport
configPassport(passport);
configMiddleware(app);

//rutas
app.use('/api', authRoutes);
app.use('/api/perfil', perfilRoutes); //protegida por el autenticado
app.use('/api', afiliacionRoutes); //para verificar la autenticación en la afiliación de una persona

//configurar socket.io
configSocket(io);

app.post('/api/logout', (req, res) => {
  res.clearCookie('token');
  res.sendStatus(200);
});

//ruta inicial
app.get('/', (req, res) => {
    res.send('Servidor funcionando');
});

//escuchar al puerto 4000
server.listen(4000, () => {
    console.log('Servidor corriendo en http://localhost:4000');
});