
export type EventItem = {
  id: number
  title: string
  category: string
  city: string
  date: string
  price: number
  image: string
  organizer: string
}

export const events: EventItem[] = [
  {
    id: 1,
    title: 'The Future of Artificial Intelligence',
    category: 'Technology',
    city: 'Noida',
    date: 'Oct 25, 2026',
    price: 299,
    image:
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=85',
    organizer: 'Tech Collective',
  },
  {
    id: 2,
    title: 'Indie Nights: Live Music',
    category: 'Music',
    city: 'Delhi',
    date: 'Oct 27, 2026',
    price: 499,
    image:
      'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=85',
    organizer: 'The Sound Room',
  },
  {
    id: 3,
    title: 'Design Your First Digital Product',
    category: 'Workshop',
    city: 'Gurugram',
    date: 'Oct 29, 2026',
    price: 199,
    image:
      'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=85',
    organizer: 'Design Circle',
  },
  {
    id: 4,
    title: 'Startup Founders Meetup',
    category: 'Networking',
    city: 'Noida',
    date: 'Nov 02, 2026',
    price: 0,
    image:
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=85',
    organizer: 'Founders Hub',
  },
  {
    id: 5,
    title: 'The Art of Street Photography',
    category: 'Arts',
    city: 'Delhi',
    date: 'Nov 05, 2026',
    price: 349,
    image:
      'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?auto=format&fit=crop&w=900&q=85',
    organizer: 'Open Frame',
  },
  {
    id: 6,
    title: 'Sunday Morning Run Club',
    category: 'Lifestyle',
    city: 'Gurugram',
    date: 'Nov 08, 2026',
    price: 149,
    image:
      'https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=900&q=85',
    organizer: 'Move Together',
  },
]

export const categories = [
  'All events',
  'Technology',
  'Music',
  'Workshop',
  'Networking',
  'Arts',
  'Lifestyle',
]
