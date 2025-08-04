import { Hono } from 'hono'
import { GameService } from './service.js'

const gameService = new GameService()

export const gameRoutes = new Hono()

// Create game endpoint
gameRoutes.post('/create', async (c) => {
  try {
    const game = await gameService.createGame()
    return c.json({
      success: true,
      game: {
        id: game.id,
        status: game.status,
        createdAt: game.createdAt
      }
    })
  } catch (error) {
    console.error('Error in create game route:', error)
    return c.json({
      success: false,
      error: 'Failed to create game'
    }, 500)
  }
})

// Get game endpoint
gameRoutes.get('/game/:id', async (c) => {
  try {
    const gameId = c.req.param('id')
    const game = await gameService.getGame(gameId)
    
    return c.json({
      success: true,
      game
    })
  } catch (error) {
    console.error('Error in get game route:', error)
    return c.json({
      success: false,
      error: error instanceof Error ? error.message : 'Failed to get game'
    }, 404)
  }
})

// Update game status endpoint
gameRoutes.put('/game/:id/status', async (c) => {
  try {
    const gameId = c.req.param('id')
    const { status } = await c.req.json()
    
    if (!status) {
      return c.json({
        success: false,
        error: 'Status is required'
      }, 400)
    }

    const game = await gameService.updateGameStatus(gameId, status)
    
    return c.json({
      success: true,
      game
    })
  } catch (error) {
    console.error('Error in update game status route:', error)
    return c.json({
      success: false,
      error: error instanceof Error ? error.message : 'Failed to update game status'
    }, 400)
  }
}) 