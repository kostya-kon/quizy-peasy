import { PrismaClient } from '@prisma/client'
import { createClient } from 'redis'

// Prisma client
export const prisma = new PrismaClient()

// Redis client
export const redis = createClient()

// Connect to Redis
redis.connect().catch(console.error)

// Graceful shutdown
process.on('beforeExit', async () => {
  await prisma.$disconnect()
  await redis.quit()
}) 