import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { WebSocketService } from './websocket.js'
import { gameRoutes } from './modules/games/routes.js'

const app = new Hono()

// Add CORS middleware - more permissive for development
app.use('*', cors({
  origin: '*', // Allow all origins for development
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowHeaders: ['Content-Type', 'Authorization', 'Accept'],
  credentials: false, // Disable credentials for now
  maxAge: 86400 // Cache preflight for 24 hours
}))

app.get('/', (c) => {
  return c.text('Hello Hono!')
})

// Mount game routes
app.route('/games', gameRoutes)

// Initialize WebSocket service
const webSocketService = new WebSocketService()

// Start WebSocket server
webSocketService.start(3001)

// Start Hono server
serve({
  fetch: app.fetch,
  port: 3000
}, (info) => {
  console.log(`Hono server is running on http://localhost:${info.port}`)
})
