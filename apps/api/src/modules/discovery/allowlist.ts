import { DiscoverySourceInfo } from '@venuvia/shared'

export interface PermittedSource extends DiscoverySourceInfo {
  feedType: 'HTML_SCRAPE' | 'JSON_FEED' | 'CULTURAL_CALENDAR'
  allowedDomains?: string[]
  sampleDataGenerator?: (city?: string) => ScrapedRawEvent[]
}

export interface ScrapedRawEvent {
  sourceUrl: string
  sourceWebsite: string
  rawTitle: string
  rawDescription: string
  rawCategory?: string
  rawCity: string
  rawVenue?: string
  rawAddress?: string
  rawDateStr: string
  rawStartTime?: string
  rawEndTime?: string
  rawPriceStr?: string
  rawCoverImage?: string
  rawOrganizer?: string
}

export const PERMITTED_SOURCES: PermittedSource[] = [
  {
    id: 'delhi-cultural-council',
    name: 'Delhi Cultural & Performing Arts Council',
    url: 'https://delhiculture.org.in/public-events',
    domain: 'delhiculture.org.in',
    supportedCities: ['Delhi', 'NCR'],
    categories: ['Arts', 'Festivals', 'Music', 'Food and drink'],
    isPermitted: true,
    complianceNotes: 'Open public cultural calendar. Attribution required. Commercial resale prohibited.',
    feedType: 'CULTURAL_CALENDAR'
  },
  {
    id: 'india-tech-summits',
    name: 'India Open Tech & Developer Summits Directory',
    url: 'https://indiatechsummits.dev/events.json',
    domain: 'indiatechsummits.dev',
    supportedCities: ['Bengaluru', 'Delhi', 'Mumbai', 'Pune', 'Hyderabad'],
    categories: ['Technology', 'Business', 'Education'],
    isPermitted: true,
    complianceNotes: 'CC-BY-4.0 open community event feed for developers and engineers.',
    feedType: 'JSON_FEED'
  },
  {
    id: 'mumbai-arts-guild',
    name: 'Mumbai Live Arts & Heritage Forum',
    url: 'https://mumbaiarts.org/calendar',
    domain: 'mumbaiarts.org',
    supportedCities: ['Mumbai', 'Thane'],
    categories: ['Music', 'Nightlife', 'Arts', 'Food and drink'],
    isPermitted: true,
    complianceNotes: 'Public notice board for performing arts and indie theatre in Maharashtra.',
    feedType: 'CULTURAL_CALENDAR'
  },
  {
    id: 'rajasthan-heritage-fests',
    name: 'Rajasthan Heritage Tourism & Literature Circle',
    url: 'https://rajasthanheritagetours.in/schedule',
    domain: 'rajasthanheritagetours.in',
    supportedCities: ['Jaipur', 'Udaipur', 'Jodhpur'],
    categories: ['Arts', 'Festivals', 'Food and drink'],
    isPermitted: true,
    complianceNotes: 'Authorized open calendar for state-wide cultural and craft exhibitions.',
    feedType: 'CULTURAL_CALENDAR'
  },
  {
    id: 'bengaluru-innovation-network',
    name: 'Bengaluru AI & DeepTech Founders Network',
    url: 'https://bengaluruaimonthly.org/events',
    domain: 'bengaluruaimonthly.org',
    supportedCities: ['Bengaluru'],
    categories: ['Technology', 'Business'],
    isPermitted: true,
    complianceNotes: 'Open tech community schedule. Free indexing allowed under public notice.',
    feedType: 'JSON_FEED'
  },
  {
    id: 'pune-indie-music',
    name: 'Pune Indie Soundscapes & Standup Guild',
    url: 'https://punesoundscapes.in/gigs',
    domain: 'punesoundscapes.in',
    supportedCities: ['Pune'],
    categories: ['Music', 'Nightlife', 'Community'],
    isPermitted: true,
    complianceNotes: 'Public gig guide for indie musicians and open-mic communities.',
    feedType: 'CULTURAL_CALENDAR'
  }
]

export function getSourceById(id: string): PermittedSource | undefined {
  return PERMITTED_SOURCES.find((s) => s.id === id)
}

export function isUrlDomainPermitted(url: string): boolean {
  try {
    const parsed = new URL(url)
    const hostname = parsed.hostname.toLowerCase().replace(/^www\./, '')
    return PERMITTED_SOURCES.some((s) => s.allowedDomains?.some((d) => hostname === d || hostname.endsWith(`.${d}`)) || hostname === s.domain)
  } catch {
    return false
  }
}
