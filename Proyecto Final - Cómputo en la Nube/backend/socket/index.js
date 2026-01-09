function configSocket(io){
    io.on('connection', socket => {
    console.log('Cliente conectado desde el servidor por Socket.io');
});
}

module.exports = configSocket;