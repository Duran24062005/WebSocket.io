# Drawing App


App de dibujos en tiempo real.

## Ejecución local

```bash
yarn install
yarn dev
```

La aplicación local escucha en `http://localhost:3000`.

## Despliegue en Vercel

El proyecto usa una Function de Node.js basada en `src/index.js`. Ese módulo
exporta el mismo `http.Server` al que está conectado Socket.IO; localmente
mantiene `server.listen()` y en Vercel deja que la plataforma gestione el
listener. `vercel.json` habilita Fluid Compute, que es el runtime necesario para
mantener conexiones WebSocket.

El cliente fuerza `transports: ['websocket']` porque Socket.IO usa HTTP
long-polling por defecto. La ruta de Socket.IO permanece en `/socket.io`, por lo
que no requiere una URL distinta en el navegador.

El conteo de usuarios y los trazos actuales permanecen en memoria de la
instancia. Por eso, si Vercel coloca clientes en instancias distintas o reinicia
una instancia, esos datos no se comparten ni persisten; para escalar esa parte
habría que añadir un almacén/pub-sub externo.
