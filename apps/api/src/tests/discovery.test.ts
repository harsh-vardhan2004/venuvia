import { describe, it, expect } from 'vitest'
import { ExtractionMethod } from '@venuvia/shared'
import { isUrlDomainPermitted, PERMITTED_SOURCES, ScrapedRawEvent } from '../modules/discovery/allowlist'
import { AiEventExtractor } from '../modules/discovery/ai-extractor'
import { EventDeduplicator } from '../modules/discovery/deduplicator'

describe('AI Event Discovery & Scraping System', () => {
  describe('Allowlist & Source Configuration', () => {
    it('contains permitted sources covering major Indian cities', () => {
      expect(PERMITTED_SOURCES.length).toBeGreaterThanOrEqual(5)
      const allCities = PERMITTED_SOURCES.flatMap(s => s.supportedCities)
      expect(allCities).toContain('Delhi')
      expect(allCities).toContain('Mumbai')
      expect(allCities).toContain('Bengaluru')
    })

    it('permits authorized URLs matching allowlist domains', () => {
      const allowed = isUrlDomainPermitted('https://delhiculture.org.in/public-events/heritage-walk')
      expect(allowed).toBe(true)
    })

    it('rejects unauthorized or non-whitelisted domains', () => {
      const denied = isUrlDomainPermitted('https://unauthorized-random-tracker.com/events')
      expect(denied).toBe(false)
    })
  })

  describe('Rule-Based NLP Extraction Fallback', () => {
    it('correctly extracts structured event data without LLM API keys', async () => {
      const rawEvent: ScrapedRawEvent = {
        sourceUrl: 'https://delhiculture.org.in/public-events/tech-summit-2026',
        sourceWebsite: 'Delhi Cultural & Performing Arts Council',
        rawTitle: 'Bangalore Tech Fest 2026',
        rawDescription: 'India\'s largest developer conference featuring AI, cloud architecture, and open-source innovations.',
        rawCategory: 'Technology',
        rawCity: 'Bengaluru',
        rawVenue: 'NIMHANS Convention Centre',
        rawAddress: 'Hosur Road, Bengaluru',
        rawDateStr: '2026-12-15 09:00 AM',
        rawPriceStr: '₹1499'
      }

      const extracted = await AiEventExtractor.extract(rawEvent, true)

      expect(extracted.title).toBe('Bangalore Tech Fest 2026')
      expect(extracted.city).toBe('Bengaluru')
      expect(extracted.category).toBe('Technology')
      expect(extracted.venueName).toBe('NIMHANS Convention Centre')
      expect(extracted.price).toBe(1499)
      expect(extracted.extractionMethod).toBe('RULE_BASED')
      expect(extracted.isIncompleteOrSuspicious).toBe(false)
    })

    it('accurately identifies free events and cultural categories', async () => {
      const rawEvent: ScrapedRawEvent = {
        sourceUrl: 'https://delhiculture.org.in/public-events/jhansi-music-walk',
        sourceWebsite: 'Delhi Cultural & Performing Arts Council',
        rawTitle: 'Jhansi Fort Heritage Music Walk 2026',
        rawDescription: 'Join classical sitar and flute recitals inside the historic Jhansi Fort ramparts. Free admission.',
        rawCity: 'Jhansi',
        rawVenue: 'Jhansi Fort Amphitheatre',
        rawDateStr: '2026-11-25 18:00',
        rawPriceStr: 'Free'
      }

      const extracted = await AiEventExtractor.extract(rawEvent, true)

      expect(extracted.price).toBe(0)
      expect(extracted.category).toBe('Music')
      expect(extracted.city).toBe('Jhansi')
      expect(extracted.extractionMethod).toBe('RULE_BASED')
    })
  })

  describe('Multi-Factor Deduplication Engine', () => {
    it('validates duplicate candidate check schema and output', async () => {
      const draft = {
        title: 'Sunburn Music Festival Mumbai 2026',
        description: 'Electronic music festival',
        summary: 'Electronic music festival',
        category: 'Music',
        city: 'Mumbai',
        venueName: 'Mahalaxmi Racecourse',
        venueAddress: 'Mumbai, Maharashtra',
        startAt: '2026-11-20T18:00:00.000Z',
        endAt: '2026-11-20T23:00:00.000Z',
        price: 999,
        currency: 'INR',
        organizerName: 'Sunburn India',
        sourceUrl: 'https://delhiculture.org.in/unique-source-url-test-' + Date.now(),
        sourceWebsite: 'Delhi Cultural & Performing Arts Council',
        rawContent: 'Sample raw content',
        extractionMethod: ExtractionMethod.RULE_BASED,
        aiConfidence: 0.85,
        isIncompleteOrSuspicious: false
      }

      const result = await EventDeduplicator.check(draft)
      expect(result).toHaveProperty('isDuplicate')
      expect(typeof result.isDuplicate).toBe('boolean')
    })
  })
})
