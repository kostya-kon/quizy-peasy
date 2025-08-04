import { Server } from 'socket.io'
import { createServer } from 'http'

export class WebSocketService {
  private io: Server
  private server: any

  constructor() {
    // Create HTTP server for Socket.IO
    this.server = createServer()

    // Create Socket.IO server
    this.io = new Server(this.server, {
      cors: {
        origin: "*", // Allow all origins for development
        methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        credentials: true,
        allowedHeaders: ["Content-Type", "Authorization"]
      },
      transports: ['websocket', 'polling']
    })

    this.setupEventHandlers()
  }

  private setupEventHandlers() {
    this.io.on('connection', (socket) => {
      console.log('A user connected:', socket.id)
      
      // Handle custom events from frontend
      socket.on('message', (data) => {
        console.log('Received message from frontend:', data)
        // Echo back to the client
        socket.emit('response', { message: 'Server received your message!', data })
      })
      
      socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id)
      })
    })
  }

  public start(port: number = 3001) {
    this.server.listen(port, () => {
      console.log(`Socket.IO server is running on http://localhost:${port}`)
    })
  }

  public getIO() {
    return this.io
  }
} 