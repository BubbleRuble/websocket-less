const ws = require('ws');

const wsServer = new ws.Server({ port: 5000 });

const socketList = [

]

wsServer.on('connection', (socket) => {
  socketList.push(socket)
  setTimeout(() => {
    socket.send("Welcome to web-socket server")
  }, 1000);
  // console.log('New frontend connected');
  socketList.forEach(item => {
    if(item !== socket) {
      item.send("new member connect")
    }
  })
});


