import { Router } from 'express'
import { AuthController } from '../controllers/auth.controller'

export const authRouter = Router()

authRouter.post('/register', AuthController.register)
authRouter.post('/login', AuthController.login)
authRouter.get('/me', AuthController.getMe)
authRouter.post('/logout', AuthController.logout)
authRouter.get('/internal/stats', AuthController.getStats)
