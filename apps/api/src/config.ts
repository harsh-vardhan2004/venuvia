import path from 'path'
import dotenv from 'dotenv'

// Load environment variables
dotenv.config({ path: path.resolve(process.cwd(), '.env') })
dotenv.config({ path: path.resolve(process.cwd(), '../../.env') })

export const config = {
  env: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT || '5001', 10),
  apiUrl: process.env.API_URL || 'http://localhost:5001',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  databaseUrl: process.env.DATABASE_URL || 'file:./dev.db',
  
  jwt: {
    secret: process.env.JWT_SECRET || 'venuvia_development_jwt_secret_key_super_secure_32_chars_long',
    expiresIn: process.env.JWT_EXPIRES_IN || '7d'
  },
  
  cookie: {
    secret: process.env.COOKIE_SECRET || 'venuvia_session_cookie_secret_long_and_random'
  },
  
  razorpay: {
    keyId: process.env.RAZORPAY_KEY_ID || 'rzp_test_placeholder_key',
    keySecret: process.env.RAZORPAY_KEY_SECRET || 'rzp_test_placeholder_secret',
    webhookSecret: process.env.RAZORPAY_WEBHOOK_SECRET || 'rzp_webhook_secret_placeholder'
  }
}
