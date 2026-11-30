import { PrismaClient } from './generated/client'
import { config } from './config'

export const prisma = new PrismaClient({
  datasources: {
    db: {
      url: config.databaseUrl
    }
  },
  log: config.env === 'development' ? ['warn', 'error'] : ['error']
})
