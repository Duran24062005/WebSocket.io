export default function SocketIo(io) {
    console.log('Prueba de socket');
    let drawData = [];
    let users = 0;
    io.on('connection', (socket) => {
        console.log('Nuevo cliente conectado', socket.id, '\n');
        for (let i = 0; i < drawData.length; i++) {
            const element = drawData[i];
            io.emit('showDrawing', element);
        }

        users++;
        io.emit('users', users);

        socket.on('disconnect', () => {
            users--;
            io.emit('users', users);
        });

        socket.on('drawing', (data) => {
            // console.log(data);
            drawData.push(data);
            io.emit('showDrawing', data);
        });

        socket.on('deleteAll', () => {
            drawData = [];
            io.emit('showDrawing', null);
        });

        socket.on('disconnect', () => {
            console.log('Cliente desconectado', socket.id, '\n');
        });
    });
    
}