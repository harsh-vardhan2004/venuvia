import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding rich Mumbai and Pune events...')

  // Find or use default organizer (Sunburn / TechPulse)
  const sunburn = await prisma.organizerProfile.findFirst({
    where: { name: { contains: 'Sunburn' } }
  })
  const techPulse = await prisma.organizerProfile.findFirst({
    where: { name: { contains: 'TechPulse' } }
  })
  const defaultOrgId = sunburn ? sunburn.id : (await prisma.organizerProfile.findFirstOrThrow()).id
  const techOrgId = techPulse ? techPulse.id : defaultOrgId

  // Fetch categories
  const musicCat = await prisma.category.findFirst({ where: { name: 'Music' } })
  const techCat = await prisma.category.findFirst({ where: { name: 'Technology' } })
  const artsCat = await prisma.category.findFirst({ where: { name: 'Arts' } })
  const foodCat = await prisma.category.findFirst({ where: { name: 'Food and drink' } })
  const nightlifeCat = await prisma.category.findFirst({ where: { name: 'Nightlife' } })

  // Ensure venues exist in Mumbai
  const venueBandra = await prisma.venue.upsert({
    where: { id: 'venue-bandra-amphi-mumbai' },
    update: {},
    create: {
      id: 'venue-bandra-amphi-mumbai',
      name: 'Bandra Fort Amphitheatre',
      address: 'Land\'s End, Bandstand, Bandra West',
      city: 'Mumbai',
      state: 'Maharashtra',
      country: 'India',
      capacity: 1200
    }
  })

  const venueGrandHyatt = await prisma.venue.upsert({
    where: { id: 'venue-grand-hyatt-mumbai' },
    update: {},
    create: {
      id: 'venue-grand-hyatt-mumbai',
      name: 'Grand Hyatt Mumbai Hotel & Residences',
      address: 'Off Western Express Highway, Santacruz East',
      city: 'Mumbai',
      state: 'Maharashtra',
      country: 'India',
      capacity: 2500
    }
  })

  const venueNcpa = await prisma.venue.upsert({
    where: { id: 'venue-ncpa-mumbai' },
    update: {},
    create: {
      id: 'venue-ncpa-mumbai',
      name: 'NCPA Jamshed Bhabha Theatre',
      address: 'NCPA Marg, Nariman Point',
      city: 'Mumbai',
      state: 'Maharashtra',
      country: 'India',
      capacity: 1109
    }
  })

  const venueKharSocial = await prisma.venue.upsert({
    where: { id: 'venue-khar-social-mumbai' },
    update: {},
    create: {
      id: 'venue-khar-social-mumbai',
      name: 'Khar Social Performance Room',
      address: 'Rohan Plaza, 5th Road, Khar West',
      city: 'Mumbai',
      state: 'Maharashtra',
      country: 'India',
      capacity: 350
    }
  })

  const venueAsiatic = await prisma.venue.upsert({
    where: { id: 'venue-asiatic-mumbai' },
    update: {},
    create: {
      id: 'venue-asiatic-mumbai',
      name: 'Asiatic Society Grand Steps',
      address: 'Town Hall, Shahid Bhagat Singh Road, Fort',
      city: 'Mumbai',
      state: 'Maharashtra',
      country: 'India',
      capacity: 500
    }
  })

  const venueNmacc = await prisma.venue.upsert({
    where: { id: 'venue-nmacc-mumbai' },
    update: {},
    create: {
      id: 'venue-nmacc-mumbai',
      name: 'The Grand Theatre, NMACC',
      address: 'Jio World Centre, G Block, BKC, Bandra East',
      city: 'Mumbai',
      state: 'Maharashtra',
      country: 'India',
      capacity: 2000
    }
  })

  const venueVersova = await prisma.venue.upsert({
    where: { id: 'venue-versova-mumbai' },
    update: {},
    create: {
      id: 'venue-versova-mumbai',
      name: 'Versova Beach Boardwalk Pavilion',
      address: 'Versova Beachfront, Andheri West',
      city: 'Mumbai',
      state: 'Maharashtra',
      country: 'India',
      capacity: 800
    }
  })

  // Pune venue
  const venuePune = await prisma.venue.upsert({
    where: { id: 'venue-high-spirits-pune' },
    update: {},
    create: {
      id: 'venue-high-spirits-pune',
      name: 'High Spirits Cafe Arena',
      address: '35A, North Main Road, Koregaon Park',
      city: 'Pune',
      state: 'Maharashtra',
      country: 'India',
      capacity: 600
    }
  })

  // Update existing Sunburn Arena start date to future
  await prisma.event.updateMany({
    where: { slug: 'sunburn-arena-mumbai-2026' },
    data: {
      startAt: new Date('2026-11-28T18:00:00.000Z'),
      endAt: new Date('2026-11-28T23:30:00.000Z'),
      status: 'PUBLISHED'
    }
  })

  const newEvents = [
    {
      slug: 'mumbai-indie-soundwave-bandra',
      title: 'Mumbai Indie Soundwave: Acoustic Nights at Bandra Fort',
      shortDescription: 'Sunset ocean breezes, soulful indie folk guitars, and breakthrough singer-songwriters by the Arabian Sea.',
      description: 'Experience pure musical intimacy overlooking the sea. Bandra Amphitheatre hosts Mumbai\'s finest indie songwriters and indie-pop collectives for an unplugged evening under fairy lights.',
      categoryName: 'Music',
      categoryId: musicCat?.id || 'cmvocc4rw000hvn6a8bom3f20',
      venueId: venueBandra.id,
      venueName: venueBandra.name,
      venueAddress: venueBandra.address,
      city: 'Mumbai',
      format: 'IN_PERSON',
      status: 'PUBLISHED',
      isFeatured: true,
      startAt: new Date('2026-11-21T17:30:00.000Z'),
      endAt: new Date('2026-11-21T22:00:00.000Z'),
      coverImage: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200&auto=format&fit=crop&q=80',
      organizerId: defaultOrgId,
      tickets: [
        { name: 'Standard Ocean Deck', category: 'PAID', price: 699, capacity: 400 },
        { name: 'VIP Front Row Seating', category: 'VIP', price: 1499, capacity: 150 }
      ]
    },
    {
      slug: 'bombay-cyber-web3-conclave-2026',
      title: 'Bombay Cyber & Agentic AI Conclave 2026',
      shortDescription: 'India\'s premier tech gathering on autonomous agent systems, AI security, and modern cloud architecture.',
      description: 'Join 1,200+ elite engineers, engineering leaders, and AI researchers at Grand Hyatt Mumbai. Keynotes by leading architects, hands-on LLM agent design workshops, and high-impact VC mixer.',
      categoryName: 'Technology',
      categoryId: techCat?.id || 'cmvocc4rx000jvn6ain0sgvgm',
      venueId: venueGrandHyatt.id,
      venueName: venueGrandHyatt.name,
      venueAddress: venueGrandHyatt.address,
      city: 'Mumbai',
      format: 'IN_PERSON',
      status: 'PUBLISHED',
      isFeatured: true,
      startAt: new Date('2026-11-24T09:30:00.000Z'),
      endAt: new Date('2026-11-24T18:30:00.000Z'),
      coverImage: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&auto=format&fit=crop&q=80',
      organizerId: techOrgId,
      tickets: [
        { name: 'Early Bird Tech Pass', category: 'EARLY_BIRD', price: 999, capacity: 300 },
        { name: 'Full Delegate & Workshop Pass', category: 'PAID', price: 2499, capacity: 500 },
        { name: 'VIP Executive Lounge & Dinner', category: 'VIP', price: 4999, capacity: 100 }
      ]
    },
    {
      slug: 'ncpa-symphony-autumn-masterpieces',
      title: 'Symphony Orchestra of India: Autumn Orchestral Masterpieces',
      shortDescription: 'An awe-inspiring classical showcase at South Bombay\'s crown cultural jewel with SOI resident conductors.',
      description: 'The world-renowned Symphony Orchestra of India performs Beethoven\'s Symphony No. 7 and Tchaikovsky\'s Violin Concerto in D Major at the acoustic marvel of Jamshed Bhabha Theatre.',
      categoryName: 'Arts',
      categoryId: artsCat?.id || 'cmvocc4rx000lvn6aaj2ubvde',
      venueId: venueNcpa.id,
      venueName: venueNcpa.name,
      venueAddress: venueNcpa.address,
      city: 'Mumbai',
      format: 'IN_PERSON',
      status: 'PUBLISHED',
      isFeatured: false,
      startAt: new Date('2026-11-26T19:00:00.000Z'),
      endAt: new Date('2026-11-26T21:30:00.000Z'),
      coverImage: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=1200&auto=format&fit=crop&q=80',
      organizerId: defaultOrgId,
      tickets: [
        { name: 'Balcony Tier', category: 'PAID', price: 850, capacity: 250 },
        { name: 'Stalls Middle', category: 'PAID', price: 1800, capacity: 400 },
        { name: 'Grand Royal Box', category: 'VIP', price: 3500, capacity: 60 }
      ]
    },
    {
      slug: 'khar-social-standup-showdown',
      title: 'Khar Social All-Star Standup Comedy Showcase',
      shortDescription: 'Unfiltered belly laughs, punchy crowd work, and 6 top Mumbai comics in an intimate underground room.',
      description: 'Spend your Friday laughing until your sides hurt! Featuring a powerhouse lineup of India\'s most viral standup comics delivering brand-new material with craft beers and bar bites.',
      categoryName: 'Nightlife',
      categoryId: nightlifeCat?.id || 'cmvocc4rw000ivn6amg8768ak',
      venueId: venueKharSocial.id,
      venueName: venueKharSocial.name,
      venueAddress: venueKharSocial.address,
      city: 'Mumbai',
      format: 'IN_PERSON',
      status: 'PUBLISHED',
      isFeatured: false,
      startAt: new Date('2026-11-27T20:00:00.000Z'),
      endAt: new Date('2026-11-27T22:30:00.000Z'),
      coverImage: 'https://images.unsplash.com/photo-1585699324551-f6c309eedeca?w=1200&auto=format&fit=crop&q=80',
      organizerId: defaultOrgId,
      tickets: [
        { name: 'General Admission Seating', category: 'PAID', price: 499, capacity: 200 },
        { name: 'Front Table & Brew Voucher', category: 'VIP', price: 999, capacity: 80 }
      ]
    },
    {
      slug: 'south-bombay-midnight-culinary-walk',
      title: 'South Bombay Midnight Culinary Trail & Irani Cafe Heritage',
      shortDescription: 'Savor Bun Maska, Berry Pulao, Kheema Pav, and colonial history under Victoria Terminus gothic streetlamps.',
      description: 'A curated 3-hour walking food odyssey through the heritage heart of Fort and Colaba. Guided by historian chefs, explore century-old Irani cafes, hidden street dessert stalls, and architectural marvels.',
      categoryName: 'Food and drink',
      categoryId: foodCat?.id || 'cmvocc4ry000mvn6a0iszjgas',
      venueId: venueAsiatic.id,
      venueName: venueAsiatic.name,
      venueAddress: venueAsiatic.address,
      city: 'Mumbai',
      format: 'IN_PERSON',
      status: 'PUBLISHED',
      isFeatured: false,
      startAt: new Date('2026-11-29T21:00:00.000Z'),
      endAt: new Date('2026-11-30T00:30:00.000Z'),
      coverImage: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&auto=format&fit=crop&q=80',
      organizerId: defaultOrgId,
      tickets: [
        { name: 'Food Walker Pass (All Tastings Included)', category: 'PAID', price: 1199, capacity: 40 }
      ]
    },
    {
      slug: 'nmacc-bollywood-classical-odyssey',
      title: 'NMACC Grand Theatre: Indian Classical Fusion & Kathak Odyssey',
      shortDescription: 'World-class acoustics, kinetic LED stagecraft, and breathtaking classical dance ensembles in BKC.',
      description: 'Immerse in breathtaking choreography and multi-instrumental sitar-tabla-violin jugalbandi at India\'s most advanced theatrical venue. A visual tour de force produced by award-winning directors.',
      categoryName: 'Arts',
      categoryId: artsCat?.id || 'cmvocc4rx000lvn6aaj2ubvde',
      venueId: venueNmacc.id,
      venueName: venueNmacc.name,
      venueAddress: venueNmacc.address,
      city: 'Mumbai',
      format: 'IN_PERSON',
      status: 'PUBLISHED',
      isFeatured: true,
      startAt: new Date('2026-12-05T18:30:00.000Z'),
      endAt: new Date('2026-12-05T21:30:00.000Z'),
      coverImage: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=1200&auto=format&fit=crop&q=80',
      organizerId: defaultOrgId,
      tickets: [
        { name: 'Silver Circle', category: 'PAID', price: 1200, capacity: 500 },
        { name: 'Gold Prime', category: 'PAID', price: 2500, capacity: 400 },
        { name: 'Diamond VIP Experience', category: 'VIP', price: 5000, capacity: 150 }
      ]
    },
    {
      slug: 'versova-sunset-electronic-sessions',
      title: 'Versova Beachfront Sunset Melodic House & Techno Sessions',
      shortDescription: 'Chilled ocean beats, artisan cocktail lounges, and sunset dancing barefoot by the Arabian Sea.',
      description: 'As golden hour paints the sky, groove to deep melodic techno, tropical house, and organic percussion. Curated by Bombay Underground Collective with live saxophone and percussions.',
      categoryName: 'Nightlife',
      categoryId: nightlifeCat?.id || 'cmvocc4rw000ivn6amg8768ak',
      venueId: venueVersova.id,
      venueName: venueVersova.name,
      venueAddress: venueVersova.address,
      city: 'Mumbai',
      format: 'IN_PERSON',
      status: 'PUBLISHED',
      isFeatured: false,
      startAt: new Date('2026-12-12T16:30:00.000Z'),
      endAt: new Date('2026-12-12T23:00:00.000Z'),
      coverImage: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&auto=format&fit=crop&q=80',
      organizerId: defaultOrgId,
      tickets: [
        { name: 'Early Bird Sunset Entry', category: 'EARLY_BIRD', price: 499, capacity: 200 },
        { name: 'General Admission Pass', category: 'PAID', price: 899, capacity: 450 }
      ]
    },
    // Pune Events
    {
      slug: 'pune-indie-rock-unplugged-high-spirits',
      title: 'Pune Indie Rock Unplugged at High Spirits Cafe',
      shortDescription: 'Koregaon Park\'s favorite backyard venue brings high-energy indie rock bands and craft beers.',
      description: 'The iconic cookout vibe of High Spirits returns with three stellar indie rock acts from Pune and Bengaluru. Catch roaring guitars, singalong choruses, and vibrant weekend community vibes.',
      categoryName: 'Music',
      categoryId: musicCat?.id || 'cmvocc4rw000hvn6a8bom3f20',
      venueId: venuePune.id,
      venueName: venuePune.name,
      venueAddress: venuePune.address,
      city: 'Pune',
      format: 'IN_PERSON',
      status: 'PUBLISHED',
      isFeatured: false,
      startAt: new Date('2026-11-22T19:30:00.000Z'),
      endAt: new Date('2026-11-22T23:00:00.000Z'),
      coverImage: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200&auto=format&fit=crop&q=80',
      organizerId: defaultOrgId,
      tickets: [
        { name: 'Standard Gig Entry', category: 'PAID', price: 499, capacity: 300 }
      ]
    },
    {
      slug: 'pune-tech-ai-founders-mixer',
      title: 'Pune DeepTech & Generative AI Founders Mixer 2026',
      shortDescription: 'Connecting Pune\'s thriving automotive, robotics, and SaaS AI builders over fireside discussions.',
      description: 'An invite-grade gathering for founders and senior engineers building AI agent systems in Pune. 4 lightning case studies, open pitch mic, and networking dinner.',
      categoryName: 'Technology',
      categoryId: techCat?.id || 'cmvocc4rx000jvn6ain0sgvgm',
      venueId: venuePune.id,
      venueName: venuePune.name,
      venueAddress: venuePune.address,
      city: 'Pune',
      format: 'IN_PERSON',
      status: 'PUBLISHED',
      isFeatured: false,
      startAt: new Date('2026-12-02T18:00:00.000Z'),
      endAt: new Date('2026-12-02T21:30:00.000Z'),
      coverImage: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1200&auto=format&fit=crop&q=80',
      organizerId: techOrgId,
      tickets: [
        { name: 'Community Founder Pass', category: 'PAID', price: 799, capacity: 150 }
      ]
    }
  ]

  for (const item of newEvents) {
    const existing = await prisma.event.findUnique({ where: { slug: item.slug } })
    if (existing) {
      console.log(`Event ${item.slug} already exists, skipping`)
      continue
    }

    const { tickets, ...eventData } = item
    const createdEvent = await prisma.event.create({
      data: {
        ...eventData,
        timezone: 'Asia/Kolkata',
        galleryImages: '[]',
        faqs: '[]',
        policies: 'Entry rules apply. Government ID required.'
      }
    })

    for (const t of tickets) {
      await prisma.ticketType.create({
        data: {
          eventId: createdEvent.id,
          name: t.name,
          category: t.category,
          price: t.price,
          currency: 'INR',
          capacity: t.capacity,
          soldCount: 0,
          minPerOrder: 1,
          maxPerOrder: 6,
          requiresSeating: false
        }
      })
    }

    console.log(`✅ Created event: ${item.title} (${item.city}) with ${tickets.length} ticket types`)
  }

  // Count total events in Mumbai
  const mumbaiCount = await prisma.event.count({
    where: { city: 'Mumbai', status: 'PUBLISHED' }
  })
  console.log(`\n🎉 Total published events in Mumbai is now: ${mumbaiCount}`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())
