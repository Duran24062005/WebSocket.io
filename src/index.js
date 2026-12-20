import express from 'express'
import http from 'http'
import { fileURLToPath } from 'url'
import path from 'path'
import { Server } from 'socket.io'
import SocketIo from './socket.js'
import cors from 'cors'

// ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express()
const server = http.createServer(app)

const io = new Server(server)
SocketIo(io)

const port = 3000
app.set('port', port)
app.use(express.static(path.join(__dirname, 'public')))
app.use(cors())



if (!process.env.VERCEL) {
    server.listen(app.get('port'), () => console.log(`DrawingApp listening on port ${app.get('port')}!`))
}

export default server
