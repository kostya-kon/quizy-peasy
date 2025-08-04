import { prisma, redis } from '../../db.js'

export class GameDal {
  async createGame() {
    const game = await prisma.game.create({
      data: {
        status: 'waiting'
      }
    })

    // Cache in Redis
    await redis.set(`game:${game.id}`, JSON.stringify({
      id: game.id,
      status: game.status,
      createdAt: game.createdAt
    }))

    return game
  }

  async getGameById(gameId: string) {
    // Try Redis first
    const cachedGame = await redis.get(`game:${gameId}`)
    if (cachedGame) {
      return JSON.parse(cachedGame)
    }

    // Fallback to PostgreSQL
    const game = await prisma.game.findUnique({
      where: { id: gameId }
    })

    if (game) {
      // Cache in Redis
      await redis.set(`game:${game.id}`, JSON.stringify(game))
    }

    return game
  }

  async updateGameStatus(gameId: string, status: string) {
    const game = await prisma.game.update({
      where: { id: gameId },
      data: { status }
    })

    // Update Redis cache
    await redis.set(`game:${gameId}`, JSON.stringify(game))

    return game
  }
} 