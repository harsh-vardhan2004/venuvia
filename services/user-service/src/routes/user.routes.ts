import { Router } from 'express'
import { UserController } from '../controllers/user.controller'

export const userRouter = Router()

userRouter.post('/internal/users', UserController.createInternalUser)
userRouter.get('/internal/users/:id', UserController.getUserById)
userRouter.get('/me', UserController.getMe)
userRouter.put('/me', UserController.updateMe)
userRouter.get('/saved-events', UserController.getSavedEvents)
userRouter.post('/saved-events/:eventId', UserController.toggleSaveEvent)
