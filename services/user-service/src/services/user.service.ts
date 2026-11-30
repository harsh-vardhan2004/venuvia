import { prisma } from '../prisma'
import { UpdateProfileInput } from '@venuvia/shared'

export class UserService {
  static async createOrUpdateProfile(data: { id: string; email: string; name: string; phone?: string }) {
    return prisma.userProfile.upsert({
      where: { id: data.id },
      create: {
        id: data.id,
        email: data.email,
        name: data.name,
        phone: data.phone
      },
      update: {
        name: data.name,
        phone: data.phone
      }
    })
  }

  static async getProfile(userId: string) {
    const profile = await prisma.userProfile.findUnique({
      where: { id: userId },
      include: {
        savedEvents: true
      }
    })

    if (!profile) {
      const error: any = new Error('User profile not found')
      error.statusCode = 404
      error.code = 'PROFILE_NOT_FOUND'
      throw error
    }

    return profile
  }

  static async updateProfile(userId: string, input: UpdateProfileInput) {
    return prisma.userProfile.update({
      where: { id: userId },
      data: {
        name: input.name,
        phone: input.phone,
        bio: input.bio,
        avatarUrl: input.avatarUrl
      }
    })
  }

  static async getSavedEvents(userId: string) {
    const records = await prisma.savedEvent.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' }
    })
    return records.map(r => r.eventId)
  }

  static async toggleSavedEvent(userId: string, eventId: string) {
    const existing = await prisma.savedEvent.findUnique({
      where: {
        userId_eventId: {
          userId,
          eventId
        }
      }
    })

    if (existing) {
      await prisma.savedEvent.delete({
        where: { id: existing.id }
      })
      return { isSaved: false }
    } else {
      await prisma.savedEvent.create({
        data: {
          userId,
          eventId
        }
      })
      return { isSaved: true }
    }
  }

  static async getUserById(userId: string) {
    return prisma.userProfile.findUnique({
      where: { id: userId }
    })
  }
}
