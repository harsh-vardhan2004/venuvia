import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding Venuvia database with realistic Indian event ecosystem...')

  // 1. Clean existing tables in order
  await prisma.checkIn.deleteMany()
  await prisma.ticket.deleteMany()
  await prisma.orderItem.deleteMany()
  await prisma.payment.deleteMany()
  await prisma.order.deleteMany()
  await prisma.promoCode.deleteMany()
  await prisma.seat.deleteMany()
  await prisma.seatingSection.deleteMany()
  await prisma.ticketType.deleteMany()
  await prisma.savedEvent.deleteMany()
  await prisma.organizerFollow.deleteMany()
  await prisma.registrationAnswer.deleteMany()
  await prisma.registrationQuestion.deleteMany()
  await prisma.trackingLink.deleteMany()
  await prisma.event.deleteMany()
  await prisma.venue.deleteMany()
  await prisma.category.deleteMany()
  await prisma.organizerMember.deleteMany()
  await prisma.organizerProfile.deleteMany()
  await prisma.session.deleteMany()
  await prisma.user.deleteMany()

  // 2. Seed Users
  const passwordHash = await bcrypt.hash('Password@123', 10)

  const adminUser = await prisma.user.create({
    data: {
      email: 'admin@venuvia.in',
      name: 'Venuvia Platform Admin',
      passwordHash,
      role: 'ADMIN',
      phone: '+91 98765 00001',
      isEmailVerified: true
    }
  })

  const sunburnOrgUser = await prisma.user.create({
    data: {
      email: 'karan@sunburn.in',
      name: 'Karan Verma',
      passwordHash,
      role: 'ORGANIZER',
      phone: '+91 98765 00002',
      isEmailVerified: true
    }
  })

  const techPulseUser = await prisma.user.create({
    data: {
      email: 'priya@techpulse.in',
      name: 'Priya Sharma',
      passwordHash,
      role: 'ORGANIZER',
      phone: '+91 98765 00003',
      isEmailVerified: true
    }
  })

  const bundelkhandOrgUser = await prisma.user.create({
    data: {
      email: 'samar@bundelkhandarts.org',
      name: 'Samar Singh',
      passwordHash,
      role: 'ORGANIZER',
      phone: '+91 98765 00004',
      isEmailVerified: true
    }
  })

  const testAttendee = await prisma.user.create({
    data: {
      email: 'attendee@venuvia.in',
      name: 'Aarav Patel',
      passwordHash,
      role: 'ATTENDEE',
      phone: '+91 98765 00005',
      isEmailVerified: true
    }
  })

  console.log('✅ Users seeded: admin@venuvia.in, karan@sunburn.in, priya@techpulse.in, attendee@venuvia.in (Password: Password@123)')

  // 3. Seed Organizer Profiles
  const sunburnProfile = await prisma.organizerProfile.create({
    data: {
      ownerId: sunburnOrgUser.id,
      name: 'Sunburn Arena & Live',
      slug: 'sunburn-arena-live',
      description: 'Asias premier electronic dance music festivals and arena concerts across India.',
      logoUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=200&auto=format&fit=crop&q=80',
      bannerUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200&auto=format&fit=crop&q=80',
      website: 'https://sunburn.in',
      supportEmail: 'tickets@sunburn.in',
      supportPhone: '+91 22 6677 8899',
      isVerified: true,
      members: {
        create: {
          userId: sunburnOrgUser.id,
          role: 'OWNER'
        }
      }
    }
  })

  const techPulseProfile = await prisma.organizerProfile.create({
    data: {
      ownerId: techPulseUser.id,
      name: 'TechPulse India Community',
      slug: 'techpulse-india',
      description: 'Organizing developer summits, founder mixers, and hands-on AI conferences across India.',
      logoUrl: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=200&auto=format&fit=crop&q=80',
      bannerUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&auto=format&fit=crop&q=80',
      website: 'https://techpulse.dev',
      supportEmail: 'contact@techpulse.dev',
      supportPhone: '+91 80 4455 6677',
      isVerified: true,
      members: {
        create: {
          userId: techPulseUser.id,
          role: 'OWNER'
        }
      }
    }
  })

  const bundelkhandProfile = await prisma.organizerProfile.create({
    data: {
      ownerId: bundelkhandOrgUser.id,
      name: 'Bundelkhand Cultural Heritage Society',
      slug: 'bundelkhand-heritage',
      description: 'Preserving and promoting the art, classical music, and historical festivals of Jhansi and Bundelkhand.',
      logoUrl: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=200&auto=format&fit=crop&q=80',
      bannerUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&auto=format&fit=crop&q=80',
      website: 'https://jhansiheritagetour.org',
      supportEmail: 'info@jhansiheritagetour.org',
      isVerified: true,
      members: {
        create: {
          userId: bundelkhandOrgUser.id,
          role: 'OWNER'
        }
      }
    }
  })

  // 4. Seed Categories
  const categoriesData = [
    { name: 'Music', slug: 'music', icon: 'music', description: 'Live concerts, festivals, classical recitals, and acoustics.' },
    { name: 'Nightlife', slug: 'nightlife', icon: 'moon', description: 'Club nights, rooftop parties, and DJ performances.' },
    { name: 'Technology', slug: 'technology', icon: 'cpu', description: 'Tech conferences, hackathons, and AI demo days.' },
    { name: 'Business', slug: 'business', icon: 'briefcase', description: 'Startup showcases, networking mixers, and investor meets.' },
    { name: 'Arts', slug: 'arts', icon: 'palette', description: 'Theatre, art exhibitions, poetry slams, and photography.' },
    { name: 'Food and drink', slug: 'food-and-drink', icon: 'utensils', description: 'Food festivals, masterclasses, and brewery crawls.' },
    { name: 'Sports and fitness', slug: 'sports-and-fitness', icon: 'activity', description: 'Marathons, yoga camps, and badminton leagues.' },
    { name: 'Festivals', slug: 'festivals', icon: 'sparkles', description: 'Cultural festivals, melas, and national celebrations.' },
    { name: 'Community', slug: 'community', icon: 'users', description: 'Meetups, volunteering drives, and neighborhood gatherings.' },
    { name: 'Education', slug: 'education', icon: 'book-open', description: 'Workshops, public lectures, and skill masterclasses.' }
  ]

  const categoryMap = new Map<string, string>()
  for (const cat of categoriesData) {
    const record = await prisma.category.create({ data: cat })
    categoryMap.set(cat.name, record.id)
  }
  console.log('✅ Categories seeded.')

  // 5. Seed Venues
  const jioGardenVenue = await prisma.venue.create({
    data: {
      name: 'Jio World Garden, BKC',
      address: 'Bandra Kurla Complex, Bandra East',
      city: 'Mumbai',
      state: 'Maharashtra',
      postalCode: '400051',
      capacity: 8000
    }
  })

  const nimhansConventionVenue = await prisma.venue.create({
    data: {
      name: 'NIMHANS Convention Centre',
      address: 'Hosur Road, Lakkasandra',
      city: 'Bengaluru',
      state: 'Karnataka',
      postalCode: '560029',
      capacity: 1200
    }
  })

  const jhansiAmphitheatre = await prisma.venue.create({
    data: {
      name: 'Rani Laxmi Bai Heritage Amphitheatre',
      address: 'Near Jhansi Fort, Cantt Area',
      city: 'Jhansi',
      state: 'Uttar Pradesh',
      postalCode: '284001',
      capacity: 1500
    }
  })

  const habitatCentreVenue = await prisma.venue.create({
    data: {
      name: 'India Habitat Centre, Lodhi Road',
      address: 'Lodhi Road, Near Airforce Bal Bharati School',
      city: 'Delhi',
      state: 'Delhi',
      postalCode: '110003',
      capacity: 600
    }
  })

  const diggiPalaceVenue = await prisma.venue.create({
    data: {
      name: 'Diggi Palace Jaipur',
      address: 'Shivaji Marg, C-Scheme',
      city: 'Jaipur',
      state: 'Rajasthan',
      postalCode: '302004',
      capacity: 3000
    }
  })

  // Add Seating Sections to Jhansi Amphitheatre for Reserved Seating demonstration
  const vipSection = await prisma.seatingSection.create({
    data: {
      venueId: jhansiAmphitheatre.id,
      name: 'VIP Front Tier',
      capacity: 20,
      basePrice: 499
    }
  })

  for (const row of ['A', 'B']) {
    for (let seatNum = 1; seatNum <= 10; seatNum++) {
      await prisma.seat.create({
        data: {
          sectionId: vipSection.id,
          row,
          seatNumber: `${seatNum}`,
          status: 'AVAILABLE'
        }
      })
    }
  }

  console.log('✅ Venues and Seating Sections created.')

  // 6. Seed Rich Events
  const now = new Date()

  // Event 1: Mumbai EDM Night
  const e1Start = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000)
  e1Start.setHours(18, 0, 0, 0)
  const e1End = new Date(e1Start.getTime() + 6 * 60 * 60 * 1000)

  const event1 = await prisma.event.create({
    data: {
      organizerId: sunburnProfile.id,
      categoryId: categoryMap.get('Music')!,
      venueId: jioGardenVenue.id,
      title: 'Sunburn Arena Mumbai 2026 feat. Global EDM Headliners',
      slug: 'sunburn-arena-mumbai-2026',
      shortDescription: 'The biggest electronic music event of the season arrives at Jio World Garden with 3 massive stages.',
      description: 'Prepare for an unforgettable night of high-octane basslines, mesmerizing laser shows, and unmatched festival energy. Sunburn Arena returns to Mumbai featuring globally celebrated DJs, state-of-the-art acoustic soundscapes, and curated food & beverage experiential zones.',
      categoryName: 'Music',
      format: 'IN_PERSON',
      status: 'PUBLISHED',
      isFeatured: true,
      city: 'Mumbai',
      venueName: jioGardenVenue.name,
      venueAddress: jioGardenVenue.address,
      startAt: e1Start,
      endAt: e1End,
      timezone: 'Asia/Kolkata',
      coverImage: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200&auto=format&fit=crop&q=80',
      agenda: JSON.stringify([
        { time: '06:00 PM', title: 'Gates open & Warmup DJs' },
        { time: '08:00 PM', title: 'Sunset Deep House Showcase' },
        { time: '10:00 PM', title: 'Mainstage International Headliner' }
      ]),
      faqs: JSON.stringify([
        { question: 'Is there an age restriction?', answer: 'Yes, attendees must be 18 years or older with government-issued photo ID.' },
        { question: 'Is parking available at Jio World Garden?', answer: 'Yes, designated multi-level basement parking is available on a first-come basis.' }
      ]),
      policies: 'No refunds on purchased tickets. Outside food, beverages, and recording equipment are strictly prohibited.'
    }
  })

  // Ticket types for Event 1
  const e1EarlyBird = await prisma.ticketType.create({
    data: {
      eventId: event1.id,
      name: 'Early Bird General Admission',
      description: 'Standard access to mainstage viewing zones at exclusive early bird pricing.',
      category: 'EARLY_BIRD',
      price: 999,
      capacity: 500,
      soldCount: 42,
      minPerOrder: 1,
      maxPerOrder: 6
    }
  })

  const e1GA = await prisma.ticketType.create({
    data: {
      eventId: event1.id,
      name: 'General Admission Phase 1',
      description: 'Unreserved standing festival access across all stages.',
      category: 'PAID',
      price: 1499,
      capacity: 1500,
      soldCount: 88,
      minPerOrder: 1,
      maxPerOrder: 8
    }
  })

  const e1VIP = await prisma.ticketType.create({
    data: {
      eventId: event1.id,
      name: 'VIP Lounge & Deck Pass',
      description: 'Elevated viewing deck, dedicated expedited entry lane, and complimentary lounge access.',
      category: 'VIP',
      price: 3499,
      capacity: 200,
      soldCount: 30,
      minPerOrder: 1,
      maxPerOrder: 4
    }
  })

  // Event 2: Bengaluru Tech & AI Summit
  const e2Start = new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000)
  e2Start.setHours(9, 30, 0, 0)
  const e2End = new Date(e2Start.getTime() + 8 * 60 * 60 * 1000)

  const event2 = await prisma.event.create({
    data: {
      organizerId: techPulseProfile.id,
      categoryId: categoryMap.get('Technology')!,
      venueId: nimhansConventionVenue.id,
      title: 'India AI & Agentic Architecture Summit 2026',
      slug: 'india-ai-agentic-architecture-summit-2026',
      shortDescription: 'Deep dive into autonomous agent swarms, multimodal reasoning, and production LLM systems with top engineers.',
      description: 'Join 1,000+ engineers, researchers, and tech founders in Bengaluru. Keynote sessions on autonomous coding agents, real-time distributed inference, and fine-tuning reasoning models. Includes networking lunch and venture partner breakout sessions.',
      categoryName: 'Technology',
      format: 'IN_PERSON',
      status: 'PUBLISHED',
      isFeatured: true,
      city: 'Bengaluru',
      venueName: nimhansConventionVenue.name,
      venueAddress: nimhansConventionVenue.address,
      startAt: e2Start,
      endAt: e2End,
      timezone: 'Asia/Kolkata',
      coverImage: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&auto=format&fit=crop&q=80',
      agenda: JSON.stringify([
        { time: '09:30 AM', title: 'Keynote: The Age of Multi-Agent Systems' },
        { time: '11:00 AM', title: 'Panel: Scaling Low-Latency Inference in Production' },
        { time: '01:00 PM', title: 'Founder & Engineer Lunch Mixer' },
        { time: '02:30 PM', title: 'Hands-on Architecture Workshops' }
      ]),
      faqs: JSON.stringify([
        { question: 'Will lunch and coffee be provided?', answer: 'Yes, full day catered lunch, refreshments, and evening tea are included with your delegate badge.' },
        { question: 'Is a student discount available?', answer: 'Yes, use promo code STUDENT50 with valid college identity proof.' }
      ]),
      policies: 'Cancellations allowed up to 48 hours prior to the event for a full refund minus processing fees.'
    }
  })

  await prisma.ticketType.create({
    data: {
      eventId: event2.id,
      name: 'Developer Delegate Pass',
      description: 'Access to keynotes, panel discussions, and exhibition booths.',
      category: 'PAID',
      price: 1999,
      capacity: 600,
      soldCount: 110,
      minPerOrder: 1,
      maxPerOrder: 5
    }
  })

  await prisma.ticketType.create({
    data: {
      eventId: event2.id,
      name: 'All-Access VIP + Speaker Dinner',
      description: 'Front-row seating, private speaker dinner, and backstage lounge access.',
      category: 'VIP',
      price: 4999,
      capacity: 80,
      soldCount: 15,
      minPerOrder: 1,
      maxPerOrder: 2
    }
  })

  // Event 3: Jhansi Heritage & Music Festival (Free event with VIP reserved seating option!)
  const e3Start = new Date(now.getTime() + 10 * 24 * 60 * 60 * 1000)
  e3Start.setHours(17, 30, 0, 0)
  const e3End = new Date(e3Start.getTime() + 5 * 60 * 60 * 1000)

  const event3 = await prisma.event.create({
    data: {
      organizerId: bundelkhandProfile.id,
      categoryId: categoryMap.get('Festivals')!,
      venueId: jhansiAmphitheatre.id,
      title: 'Jhansi Heritage Classical Sitar & Sufi Melodies',
      slug: 'jhansi-heritage-classical-sitar-sufi-melodies',
      shortDescription: 'An enchanting evening of North Indian classical music, Bundeli folk rhythms, and Sufi compositions.',
      description: 'Set against the illuminated ramparts of the historic Jhansi Fort, the Bundelkhand Cultural Heritage Society presents a timeless musical rendezvous. Renowned instrumentalists and traditional vocalists gather for a soul-stirring open-air cultural celebration.',
      categoryName: 'Festivals',
      format: 'IN_PERSON',
      status: 'PUBLISHED',
      isFeatured: true,
      city: 'Jhansi',
      venueName: jhansiAmphitheatre.name,
      venueAddress: jhansiAmphitheatre.address,
      startAt: e3Start,
      endAt: e3End,
      timezone: 'Asia/Kolkata',
      coverImage: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&auto=format&fit=crop&q=80',
      policies: 'Free general admission seats are unreserved. VIP front rows require prior booking.'
    }
  })

  const e3FreeTicket = await prisma.ticketType.create({
    data: {
      eventId: event3.id,
      name: 'Complimentary General Registration',
      description: 'Free community entry with unreserved lawn and gallery seating.',
      category: 'FREE',
      price: 0,
      capacity: 1000,
      soldCount: 245,
      minPerOrder: 1,
      maxPerOrder: 4
    }
  })

  await prisma.ticketType.create({
    data: {
      eventId: event3.id,
      name: 'Reserved Front Row Amphitheatre Seat',
      description: 'Designated seated pass in the front tier with tea and souvenir booklet.',
      category: 'PAID',
      price: 499,
      capacity: 50,
      soldCount: 20,
      minPerOrder: 1,
      maxPerOrder: 4,
      requiresSeating: true
    }
  })

  // Event 4: Delhi Culinary Walk
  const e4Start = new Date(now.getTime() + 4 * 24 * 60 * 60 * 1000)
  e4Start.setHours(16, 0, 0, 0)
  const e4End = new Date(e4Start.getTime() + 4 * 60 * 60 * 1000)

  const event4 = await prisma.event.create({
    data: {
      organizerId: techPulseProfile.id,
      categoryId: categoryMap.get('Food and drink')!,
      venueId: habitatCentreVenue.id,
      title: 'Old Delhi Midnight Culinary Walk & Heritage Tasting',
      slug: 'old-delhi-midnight-culinary-walk-heritage-tasting',
      shortDescription: 'Explore the storied lanes of Chandni Chowk with curated kebabs, daulat ki chaat, and historic tales.',
      description: 'A curated 4-hour guided heritage walking tour through the gastronomic heart of Shahjahanabad. Taste generations-old recipes, meet master sweetmakers, and uncover culinary secrets preserved since the Mughal era.',
      categoryName: 'Food and drink',
      format: 'IN_PERSON',
      status: 'PUBLISHED',
      isFeatured: false,
      city: 'Delhi',
      venueName: 'Jama Masjid Gate 3 (Starting Point)',
      venueAddress: 'Chandni Chowk, Old Delhi',
      startAt: e4Start,
      endAt: e4End,
      timezone: 'Asia/Kolkata',
      coverImage: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&auto=format&fit=crop&q=80'
    }
  })

  await prisma.ticketType.create({
    data: {
      eventId: event4.id,
      name: 'Culinary Tour Ticket',
      description: 'Includes guided tour, all food tastings, bottled water, and safety escorts.',
      category: 'PAID',
      price: 899,
      capacity: 35,
      soldCount: 12,
      minPerOrder: 1,
      maxPerOrder: 4
    }
  })

  // Event 5: Jaipur Literature & Arts Conclave (Free Event)
  const e5Start = new Date(now.getTime() + 20 * 24 * 60 * 60 * 1000)
  e5Start.setHours(10, 0, 0, 0)
  const e5End = new Date(e5Start.getTime() + 7 * 60 * 60 * 1000)

  const event5 = await prisma.event.create({
    data: {
      organizerId: bundelkhandProfile.id,
      categoryId: categoryMap.get('Arts')!,
      venueId: diggiPalaceVenue.id,
      title: 'Jaipur Autumn Literature & Spoken Word Conclave',
      slug: 'jaipur-autumn-literature-spoken-word-conclave',
      shortDescription: 'Two days of poetry readings, book discussions, and philosophical debates in the royal courtyards.',
      description: 'Celebrating stories that challenge minds and warm hearts. Meet celebrated novelists, young poet laureates, and dramatists at the idyllic lawns of Diggi Palace.',
      categoryName: 'Arts',
      format: 'IN_PERSON',
      status: 'PUBLISHED',
      isFeatured: false,
      city: 'Jaipur',
      venueName: diggiPalaceVenue.name,
      venueAddress: diggiPalaceVenue.address,
      startAt: e5Start,
      endAt: e5End,
      timezone: 'Asia/Kolkata',
      coverImage: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200&auto=format&fit=crop&q=80'
    }
  })

  await prisma.ticketType.create({
    data: {
      eventId: event5.id,
      name: 'Free Visitor Registration',
      description: 'Free public pass for general lawn sessions and open mic stages.',
      category: 'FREE',
      price: 0,
      capacity: 2500,
      soldCount: 420,
      minPerOrder: 1,
      maxPerOrder: 5
    }
  })

  // Event 6: Online Masterclass (Online format)
  const e6Start = new Date(now.getTime() + 5 * 24 * 60 * 60 * 1000)
  e6Start.setHours(15, 0, 0, 0)
  const e6End = new Date(e6Start.getTime() + 3 * 60 * 60 * 1000)

  const event6 = await prisma.event.create({
    data: {
      organizerId: techPulseProfile.id,
      categoryId: categoryMap.get('Business')!,
      title: 'Mastering Product-Led Growth for Modern B2B Startups',
      slug: 'mastering-product-led-growth-b2b-startups',
      shortDescription: 'Live interactive online masterclass with Silicon Valley and Indian unicorn product leaders.',
      description: 'Discover how top SaaS companies achieve self-serve virality, optimize customer acquisition funnels, and design pricing strategies that convert.',
      categoryName: 'Business',
      format: 'ONLINE',
      status: 'PUBLISHED',
      isFeatured: false,
      city: 'Delhi',
      onlineUrl: 'https://meet.google.com/venuvia-demo-webinar',
      startAt: e6Start,
      endAt: e6End,
      timezone: 'Asia/Kolkata',
      coverImage: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1200&auto=format&fit=crop&q=80'
    }
  })

  await prisma.ticketType.create({
    data: {
      eventId: event6.id,
      name: 'Live Stream & Recording Access',
      description: 'Interactive Zoom stream, Q&A chat access, and session replay recording.',
      category: 'PAID',
      price: 499,
      capacity: 500,
      soldCount: 82,
      minPerOrder: 1,
      maxPerOrder: 3
    }
  })

  // 7. Seed Promo Codes
  await prisma.promoCode.create({
    data: {
      organizerId: sunburnProfile.id,
      eventId: event1.id,
      code: 'SUNBURN20',
      discountType: 'PERCENTAGE',
      discountValue: 20,
      maxUses: 100,
      usedCount: 5,
      isActive: true
    }
  })

  await prisma.promoCode.create({
    data: {
      organizerId: techPulseProfile.id,
      code: 'WELCOME100',
      discountType: 'FIXED_AMOUNT',
      discountValue: 100,
      maxUses: 500,
      usedCount: 12,
      isActive: true
    }
  })

  // 8. Seed Saved Events and Follows for the test attendee
  await prisma.savedEvent.create({
    data: {
      userId: testAttendee.id,
      eventId: event1.id
    }
  })

  await prisma.savedEvent.create({
    data: {
      userId: testAttendee.id,
      eventId: event3.id
    }
  })

  await prisma.organizerFollow.create({
    data: {
      userId: testAttendee.id,
      organizerId: sunburnProfile.id
    }
  })

  // 9. Seed a completed order with tickets for the test attendee
  const orderNumber = `ORD-${Date.now().toString(36).toUpperCase()}-TEST`
  const order = await prisma.order.create({
    data: {
      orderNumber,
      userId: testAttendee.id,
      eventId: event1.id,
      status: 'COMPLETED',
      subtotal: 1499,
      discountAmount: 0,
      feeAmount: 75,
      taxAmount: 13.5,
      totalAmount: 1587.5,
      attendeeFirstName: 'Aarav',
      attendeeLastName: 'Patel',
      attendeeEmail: 'attendee@venuvia.in',
      attendeePhone: '+91 98765 00005',
      items: {
        create: {
          ticketTypeId: e1GA.id,
          quantity: 1,
          unitPrice: 1499,
          subtotal: 1499
        }
      },
      payment: {
        create: {
          provider: 'MOCK_RAZORPAY',
          providerPaymentId: 'pay_test_seeded_mock_001',
          amount: 1587.5,
          status: 'PAID'
        }
      }
    }
  })

  const ticketNumber = `TKT-${Math.random().toString(36).substring(2, 8).toUpperCase()}-1`
  await prisma.ticket.create({
    data: {
      ticketNumber,
      orderId: order.id,
      eventId: event1.id,
      ticketTypeId: e1GA.id,
      attendeeName: 'Aarav Patel',
      attendeeEmail: 'attendee@venuvia.in',
      qrCodeData: JSON.stringify({ ticketNumber, eventId: event1.id, orderId: order.id }),
      status: 'VALID'
    }
  })

  console.log('✅ Seed complete! Events, tickets, orders, and venues successfully populated.')
}

main()
  .catch((e) => {
    console.error('❌ Seeding error:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
