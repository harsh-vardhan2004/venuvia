import dotenv from 'dotenv'
dotenv.config()

import bcrypt from 'bcryptjs'
import QRCode from 'qrcode'
import crypto from 'crypto'
import { PrismaClient as AuthPrisma } from '../services/auth-service/src/generated/client'
import { PrismaClient as UserPrisma } from '../services/user-service/src/generated/client'
import { PrismaClient as EventPrisma } from '../services/event-service/src/generated/client'
import { PrismaClient as BookingPrisma } from '../services/booking-service/src/generated/client'
import { PrismaClient as OrganizerPrisma } from '../services/organizer-service/src/generated/client'
import { PrismaClient as NotificationPrisma } from '../services/notification-service/src/generated/client'

async function seedMicroservices() {
  console.log('🌱 ========================================== 🌱')
  console.log('   SEEDING VENUVIA MICROSERVICES DATABASES')
  console.log('🌱 ========================================== 🌱')

  const authPrisma = new AuthPrisma({
    datasources: { db: { url: process.env.DATABASE_URL_AUTH || 'postgresql://postgres:postgrespassword@localhost:5432/venuvia_auth' } }
  })
  const userPrisma = new UserPrisma({
    datasources: { db: { url: process.env.DATABASE_URL_USER || 'postgresql://postgres:postgrespassword@localhost:5432/venuvia_user' } }
  })
  const eventPrisma = new EventPrisma({
    datasources: { db: { url: process.env.DATABASE_URL_EVENT || 'postgresql://postgres:postgrespassword@localhost:5432/venuvia_event' } }
  })
  const bookingPrisma = new BookingPrisma({
    datasources: { db: { url: process.env.DATABASE_URL_BOOKING || 'postgresql://postgres:postgrespassword@localhost:5432/venuvia_booking' } }
  })
  const organizerPrisma = new OrganizerPrisma({
    datasources: { db: { url: process.env.DATABASE_URL_ORGANIZER || 'postgresql://postgres:postgrespassword@localhost:5432/venuvia_organizer' } }
  })
  const notificationPrisma = new NotificationPrisma({
    datasources: { db: { url: process.env.DATABASE_URL_NOTIFICATION || 'postgresql://postgres:postgrespassword@localhost:5432/venuvia_notification' } }
  })

  const passwordHash = await bcrypt.hash('Password123!', 10)

  // 1. Seed Auth Service & User Service
  console.log('[1/6] Seeding Auth and User Services...')
  const users = [
    {
      id: 'usr_priya_attendee',
      email: 'priya.sharma@example.com',
      name: 'Priya Sharma',
      role: 'ATTENDEE',
      phone: '+91 98765 43210'
    },
    {
      id: 'usr_rahul_organizer',
      email: 'rahul.mehta@sunburnfest.in',
      name: 'Rahul Mehta',
      role: 'ORGANIZER',
      phone: '+91 98200 12345'
    },
    {
      id: 'usr_admin_platform',
      email: 'admin@venuvia.com',
      name: 'Venuvia Admin',
      role: 'ADMIN',
      phone: '+91 99999 88888'
    }
  ]

  for (const u of users) {
    await authPrisma.userCredential.upsert({
      where: { email: u.email },
      update: { name: u.name, passwordHash, role: u.role },
      create: {
        id: u.id,
        email: u.email,
        name: u.name,
        passwordHash,
        role: u.role,
        phone: u.phone,
        isEmailVerified: true
      }
    })

    await userPrisma.userProfile.upsert({
      where: { id: u.id },
      update: { name: u.name, phone: u.phone },
      create: {
        id: u.id,
        email: u.email,
        name: u.name,
        phone: u.phone
      }
    })
  }

  // 2. Seed Organizer Service
  console.log('[2/6] Seeding Organizer Service...')
  const organizer = await organizerPrisma.organizerProfile.upsert({
    where: { slug: 'sunburn-live' },
    update: {},
    create: {
      id: 'org_sunburn_live',
      ownerId: 'usr_rahul_organizer',
      name: 'Sunburn Live Entertainment',
      slug: 'sunburn-live',
      description: 'India’s premier electronic music and arena live entertainment brand.',
      website: 'https://sunburn.in',
      supportEmail: 'contact@sunburnfest.in',
      supportPhone: '+91 22 6677 8899',
      isVerified: true,
      members: {
        create: {
          userId: 'usr_rahul_organizer',
          role: 'OWNER'
        }
      }
    }
  })

  // 3. Seed Event Service
  console.log('[3/6] Seeding Event Service...')
  const categories = [
    { name: 'Music', slug: 'music', icon: 'music' },
    { name: 'Nightlife', slug: 'nightlife', icon: 'sparkles' },
    { name: 'Technology', slug: 'technology', icon: 'cpu' },
    { name: 'Food & Drink', slug: 'food-drink', icon: 'utensils' },
    { name: 'Arts & Culture', slug: 'arts-culture', icon: 'palette' },
    { name: 'Business', slug: 'business', icon: 'briefcase' },
    { name: 'Comedy', slug: 'comedy', icon: 'smile' }
  ]

  for (const cat of categories) {
    await eventPrisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat
    })
  }

  const sampleEvents = [
    {
      id: 'evt_sunburn_mumbai_2026',
      title: 'Sunburn Arena Mumbai: Electronic Horizon Tour',
      slug: 'sunburn-arena-mumbai-electronic-horizon',
      shortDescription: 'Witness Asia’s premier dance music experience with state-of-the-art visual lasers and top global headliners.',
      description: 'Sunburn Arena returns to Mumbai with an electrifying stadium spectacle! Featuring multi-genre electronic music titans, mind-bending LED visuals, immersive SFX pyrotechnics, and curated food villages.',
      category: 'Music',
      format: 'IN_PERSON',
      status: 'PUBLISHED',
      city: 'Mumbai',
      venueName: 'Jio World Garden, BKC',
      venueAddress: 'Plot No: RG1A, G Block BKC, Bandra Kurla Complex, Mumbai, Maharashtra 400051',
      startAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
      endAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000 + 7 * 60 * 60 * 1000),
      coverImage: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200&auto=format&fit=crop&q=80',
      organizerId: organizer.id,
      isFeatured: true,
      ticketTypes: [
        { name: 'Early Bird GA', price: 999, capacity: 200, category: 'EARLY_BIRD' },
        { name: 'Phase 1 GA', price: 1499, capacity: 500, category: 'PAID' },
        { name: 'VIP Arena Lounge', price: 3499, capacity: 100, category: 'VIP' }
      ]
    },
    {
      id: 'evt_ai_summit_bengaluru',
      title: 'Bengaluru AI & DeepTech Builders Summit 2026',
      slug: 'bengaluru-ai-deeptech-builders-summit-2026',
      shortDescription: 'Join 1,000+ engineers, researchers, and venture founders exploring agentic workflows and LLM infrastructure.',
      description: 'The definitive technical gathering for India’s AI engineering ecosystem. Deep dives into multi-agent systems, local model deployment, GPU infrastructure, and live venture pitch showcases.',
      category: 'Technology',
      format: 'IN_PERSON',
      status: 'PUBLISHED',
      city: 'Bengaluru',
      venueName: 'The Lalit Ashok, Grand Ballroom',
      venueAddress: 'Kumara Krupa High Grounds, Bengaluru, Karnataka 560001',
      startAt: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000),
      endAt: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000 + 8 * 60 * 60 * 1000),
      coverImage: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&auto=format&fit=crop&q=80',
      organizerId: organizer.id,
      isFeatured: true,
      ticketTypes: [
        { name: 'Developer Pass', price: 499, capacity: 300, category: 'PAID' },
        { name: 'Founder & Investor Pass', price: 1999, capacity: 150, category: 'VIP' }
      ]
    },
    {
      id: 'evt_delhi_food_heritage',
      title: 'Old Delhi Midnight Culinary Walk & Heritage Tasting',
      slug: 'old-delhi-midnight-culinary-walk-heritage-tasting',
      shortDescription: 'Explore the storied lanes of Chandni Chowk, sampling century-old recipes, kebabs, and authentic sweets.',
      description: 'Walk through the historical heart of Shahjahanabad under the night sky. Guided by master culinary historians, sample slow-cooked nihari, jalebis, kulfi, and secret mughlai delicacies.',
      category: 'Food & Drink',
      format: 'IN_PERSON',
      status: 'PUBLISHED',
      city: 'Delhi',
      venueName: 'Chandni Chowk Heritage Precinct',
      venueAddress: 'Near Jama Masjid Gate 1, Chandni Chowk, Old Delhi 110006',
      startAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      endAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000 + 4 * 60 * 60 * 1000),
      coverImage: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&auto=format&fit=crop&q=80',
      organizerId: organizer.id,
      isFeatured: true,
      ticketTypes: [
        { name: 'Heritage Walk Pass', price: 799, capacity: 40, category: 'PAID' }
      ]
    },
    {
      id: 'evt_jhansi_sound_light',
      title: 'Jhansi Fort Historical Sound & Light Spectacle',
      slug: 'jhansi-fort-sound-light-spectacle',
      shortDescription: 'Relive the valiant history of Rani Lakshmibai through cutting-edge 3D projection mapping on fort battlements.',
      description: 'An unforgettable evening beneath the ramparts of Jhansi Fort. Dramatic narrations, symphony orchestral scoring, and high-lumen architectural projections celebrate Bundelkhand courage.',
      category: 'Arts & Culture',
      format: 'IN_PERSON',
      status: 'PUBLISHED',
      city: 'Jhansi',
      venueName: 'Jhansi Fort Open Amphitheatre',
      venueAddress: 'Fort Area, Jhansi, Uttar Pradesh 284001',
      startAt: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
      endAt: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000 + 3 * 60 * 60 * 1000),
      coverImage: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200&auto=format&fit=crop&q=80',
      organizerId: organizer.id,
      isFeatured: true,
      ticketTypes: [
        { name: 'General Entry', price: 0, capacity: 500, category: 'FREE' },
        { name: 'Front Row Royal Seating', price: 299, capacity: 100, category: 'PAID' }
      ]
    }
  ]

  for (const e of sampleEvents) {
    const { ticketTypes, ...eventFields } = e
    const createdEvent = await eventPrisma.event.upsert({
      where: { id: e.id },
      update: { ...eventFields },
      create: { ...eventFields }
    })

    for (const t of ticketTypes) {
      await eventPrisma.ticketType.create({
        data: {
          eventId: createdEvent.id,
          name: t.name,
          price: t.price,
          capacity: t.capacity,
          category: t.category,
          soldCount: 0
        }
      })
    }
  }

  // 4. Seed Booking Service (Promo codes & Demo Tickets)
  console.log('[4/6] Seeding Booking Service...')
  await bookingPrisma.promoCode.upsert({
    where: {
      eventId_code: {
        eventId: 'evt_sunburn_mumbai_2026',
        code: 'SUNBURN20'
      }
    },
    update: {},
    create: {
      eventId: 'evt_sunburn_mumbai_2026',
      code: 'SUNBURN20',
      discountType: 'PERCENTAGE',
      discountValue: 20,
      maxUses: 500,
      isActive: true
    }
  })

  // Seed sample completed order and ticket for Priya
  const sampleTicketNum = `TKT-DEMO-${crypto.randomBytes(3).toString('hex').toUpperCase()}`
  const qrData = await QRCode.toDataURL(sampleTicketNum, { margin: 1, width: 220 })

  await bookingPrisma.order.upsert({
    where: { orderNumber: 'ORD-DEMO-MUMBAI-001' },
    update: {},
    create: {
      orderNumber: 'ORD-DEMO-MUMBAI-001',
      userId: 'usr_priya_attendee',
      eventId: 'evt_sunburn_mumbai_2026',
      status: 'COMPLETED',
      subtotal: 1499,
      discountAmount: 0,
      platformFee: 75,
      taxes: 283,
      totalAmount: 1857,
      attendeeName: 'Priya Sharma',
      attendeeEmail: 'priya.sharma@example.com',
      attendeePhone: '+91 98765 43210',
      items: {
        create: {
          ticketTypeId: 'demo_ticket_type',
          ticketTypeName: 'Phase 1 GA',
          unitPrice: 1499,
          quantity: 1,
          subtotal: 1499
        }
      },
      tickets: {
        create: {
          ticketNumber: sampleTicketNum,
          eventId: 'evt_sunburn_mumbai_2026',
          ticketTypeId: 'demo_ticket_type',
          attendeeName: 'Priya Sharma',
          attendeeEmail: 'priya.sharma@example.com',
          status: 'VALID',
          qrCodeData: qrData
        }
      }
    }
  })

  // 5. Seed Notification Service
  console.log('[5/6] Seeding Notification Service...')
  await notificationPrisma.notificationRecord.create({
    data: {
      userId: 'usr_priya_attendee',
      title: 'Tickets Ready for Sunburn Arena Mumbai!',
      message: 'Your booking ORD-DEMO-MUMBAI-001 is confirmed. Your digital entry pass and QR code are ready.',
      type: 'BOOKING_CONFIRMATION'
    }
  })

  console.log('[6/6] Disconnecting Prisma clients...')
  await Promise.all([
    authPrisma.$disconnect(),
    userPrisma.$disconnect(),
    eventPrisma.$disconnect(),
    bookingPrisma.$disconnect(),
    organizerPrisma.$disconnect(),
    notificationPrisma.$disconnect()
  ])

  console.log('✅ Microservices database seeding completed successfully!')
}

seedMicroservices().catch((err) => {
  console.error('❌ Seeding error:', err)
  process.exit(1)
})
