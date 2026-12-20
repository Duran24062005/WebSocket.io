  const socket = io({ transports: ['websocket'] });
  let click = false;
  let movingMouse = false;
  let xPosition = 0;
  let yPosition = 0;
  let previewPosition = null;
  let color = 'black';
  
  const usersElement = document.getElementById('users');
  const canvas = document.getElementById('canvas');
  const context = canvas.getContext('2d');

  // Alto y ancho del navegador
  const width = window.innerWidth;
  const height = window.innerHeight;

  canvas.width = width;
  canvas.height = height;

  canvas.addEventListener('mousedown', (e)=>{
    // console.log(e.clientX + ' ' + e.clientY);
    click = true;
  })

  canvas.addEventListener('mouseup', (e)=>{
    // console.log('Ya no hay click');
    click = false;
  })

  canvas.addEventListener('mousemove', (e)=>{
    // console.log(e);
    xPosition = e.clientX;
    yPosition = e.clientY;
    movingMouse = true;
  })

  function changeColor(newColor) {
    color = newColor;
    context.strokeStyle = color;
    context.stroke();
  }

  function deleteAll() {
    socket.emit('deleteAll');
  }

  socket.on('users', (numUsers) => {
      usersElement.innerHTML = `Usuarios conectados: ${numUsers}`;
      if (numUsers <= 1) {
        usersElement.style.color = 'blue';
      }
    });

  function createDrawing(params) {
    if (click && movingMouse  && previewPosition != null) {
      let drawing = {
        xPosition: xPosition,
        yPosition: yPosition,
        color: color,
        previewPosition: previewPosition
      };
      socket.emit('drawing', drawing);
    };
    previewPosition = {
      xPosition: xPosition,
      yPosition: yPosition
    };
    setTimeout(createDrawing, 25)
  }


  socket.on('showDrawing', (draw) => {
    if (draw == null) {
      context.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }
    context.beginPath()
    context.lineWidth = 3
    context.strokeStyle = draw.color
    context.moveTo(draw.xPosition, draw.yPosition)
    context.lineTo(draw.previewPosition.xPosition, draw.previewPosition.yPosition)
    context.stroke()
  });








document.addEventListener('DOMContentLoaded', async () => {
  createDrawing();
});
