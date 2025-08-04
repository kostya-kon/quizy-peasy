import { GameDal } from './dal.js'

export class GameService {
  private gameDal: GameDal

  constructor() {
    this.gameDal = new GameDal()
  }

  async createGame() {
    try {
      const game = await this.gameDal.createGame()
      console.log(`Game created: ${game.id}`)
      return game
    } catch (error) {
      console.error('Error creating game:', error)
      throw error
    }
  }

  async getGame(gameId: string) {
    try {
      if (!gameId) {
        throw new Error('Game ID is required')
      }

      const game = await this.gameDal.getGameById(gameId)
      if (!game) {
        throw new Error('Game not found')
      }

      return game
    } catch (error) {
      console.error('Error getting game:', error)
      throw error
    }
  }

  async updateGameStatus(gameId: string, status: string) {
    try {
      if (!gameId) {
        throw new Error('Game ID is required')
      }

      if (!status) {
        throw new Error('Status is required')
      }

      // Validate status
      const validStatuses = ['waiting', 'active', 'finished']
      if (!validStatuses.includes(status)) {
        throw new Error(`Invalid status. Must be one of: ${validStatuses.join(', ')}`)
      }

      const game = await this.gameDal.updateGameStatus(gameId, status)
      console.log(`Game ${gameId} status updated to: ${status}`)
      return game
    } catch (error) {
      console.error('Error updating game status:', error)
      throw error
    }
  }
} 