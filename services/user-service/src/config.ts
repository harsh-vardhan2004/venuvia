import path from 'path'
import dotenv from 'dotenv'

dotenv.config({ path: path.resolve(process.cwd(), '.env') })
dotenv.config({ path: path.resolve(process.cwd(), '../../.env') })

export const config = {
  env: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.USER_PORT || '5003', 10),
  databaseUrl: process.env.DATABASE_URL_USER || (process.env.DATABASE_URL?.startsWith('postgresql') ? process.env.DATABASE_URL : 'postgresql://postgres:postgrespassword@localhost:5432/venuvia_user'),
  redisUrl: process.env.REDIS_URL || 'redis://localhost:6379'
}
