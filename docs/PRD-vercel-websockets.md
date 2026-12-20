# PRD: soporte de WebSockets en Vercel

## Problema y objetivo

La aplicación funciona como servidor Node/Express con Socket.IO cuando ejecuta
`src/index.js` en un proceso local, pero el servidor HTTP actual siempre llama a
`listen()` y no exporta el `http.Server` que Vercel necesita adaptar como
Function. Además, el cliente de Socket.IO puede comenzar con long-polling, que
no es el transporte deseado para este despliegue.

El objetivo es que la misma aplicación pueda desplegarse en Vercel con
WebSockets, conservando el flujo local y modificando el proyecto lo mínimo
posible.

## Alcance

- Activar Fluid Compute en `vercel.json`.
- Mantener `src/index.js` como entrypoint de Vercel y exportar su servidor HTTP.
- Ejecutar `listen()` únicamente fuera de Vercel para no iniciar un listener
  independiente dentro de la Function.
- Forzar el transporte WebSocket en el cliente de Socket.IO.
- Documentar la limitación de estado en memoria y la necesidad de reconexión.

Fuera de alcance: migrar desde Socket.IO, introducir Redis, cambiar el modelo de
datos de los dibujos o desplegar el proyecto desde la CLI.

## Actores y flujo afectado

El navegador carga la página estática desde la Function, solicita el cliente
Socket.IO por `/socket.io/socket.io.js` y abre la conexión en `/socket.io`. El
servidor HTTP exportado por `src/index.js` recibe tanto esas solicitudes como
la actualización WebSocket y delega los eventos a `src/socket.js`.

## Contratos y reglas

- El entrypoint debe exportar por defecto el mismo `http.Server` al que está
  conectado Socket.IO.
- En Vercel, el cliente usa `transports: ['websocket']` para evitar el fallback
  inicial a HTTP long-polling.
- Fluid Compute queda habilitado explícitamente mediante `fluid: true`.
- `drawData` y `users` siguen siendo estado en memoria de una instancia. La
  aplicación conserva el comportamiento actual, pero no garantiza compartir
  dibujos entre instancias ni después de reinicios o despliegues.

## Validaciones y riesgos

- El servidor local debe continuar arrancando en el puerto 3000.
- El módulo debe exponer un servidor HTTP sin lanzar `listen()` durante la
  carga como Function.
- El HTML debe seguir sirviendo `/socket.io/socket.io.js` y `/script.js`.
- Una conexión puede cerrarse al alcanzar el límite de duración de la Function;
  Socket.IO debe poder reconectarse.
- La prueba definitiva de upgrade WebSocket requiere un deployment de Vercel;
  las pruebas locales solo validan el entrypoint y el flujo local.

## Resultado esperado

Un diff pequeño y trazable que permita conectar la aplicación a Vercel con
WebSockets sin cambiar su arquitectura ni su experiencia local.
