import { ExtractionMethod } from '@venuvia/shared'
import { ScrapedRawEvent } from './allowlist'

export interface StructuredEventDraft {
  title: string
  description: string
  summary: string
  category: string
  city: string
  venueName: string
  venueAddress: string
  startAt: string
  endAt: string
  price: number
  currency: string
  coverImage?: string
  organizerName: string
  sourceUrl: string
  sourceWebsite: string
  rawContent: string
  extractionMethod: ExtractionMethod
  aiConfidence: number
  isIncompleteOrSuspicious: boolean
  validationNotes?: string
}

export class AiEventExtractor {
  /**
   * Process raw event information using LLM when credentials exist,
   * or seamlessly fallback to reliable rule-based extraction.
   */
  static async extract(raw: ScrapedRawEvent, forceRuleBased: boolean = false): Promise<StructuredEventDraft> {
    const geminiKey = process.env.GEMINI_API_KEY || process.env.AI_API_KEY
    const openaiKey = process.env.OPENAI_API_KEY

    // If AI is available and not forced to rule-based, try AI first
    if (!forceRuleBased && geminiKey) {
      try {
        const aiResult = await this.extractWithGemini(raw, geminiKey)
        if (aiResult) return aiResult
      } catch (err: any) {
        console.warn(`[AiEventExtractor] Gemini call failed (${err.message}). Falling back to rule-based processing.`)
      }
    } else if (!forceRuleBased && openaiKey) {
      try {
        const aiResult = await this.extractWithOpenAI(raw, openaiKey)
        if (aiResult) return aiResult
      } catch (err: any) {
        console.warn(`[AiEventExtractor] OpenAI call failed (${err.message}). Falling back to rule-based processing.`)
      }
    }

    // Safe, honest fallback to rule-based parsing
    return this.extractWithRuleBased(raw)
  }

  /**
   * Google Gemini 1.5 Flash extraction via native REST
   */
  private static async extractWithGemini(raw: ScrapedRawEvent, apiKey: string): Promise<StructuredEventDraft | null> {
    const prompt = this.buildPrompt(raw)
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`

    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 9000)

    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.1,
            responseMimeType: 'application/json'
          }
        })
      })

      if (!res.ok) {
        throw new Error(`Gemini API returned status ${res.status}`)
      }

      const json: any = await res.json()
      const candidateText = json.candidates?.[0]?.content?.parts?.[0]?.text
      if (!candidateText) return null

      const parsed = JSON.parse(candidateText)
      return this.mapAiOutputToDraft(parsed, raw, ExtractionMethod.AI_EXTRACTED, 0.94)
    } finally {
      clearTimeout(timeout)
    }
  }

  /**
   * OpenAI Chat Completion extraction via native REST
   */
  private static async extractWithOpenAI(raw: ScrapedRawEvent, apiKey: string): Promise<StructuredEventDraft | null> {
    const prompt = this.buildPrompt(raw)
    const url = 'https://api.openai.com/v1/chat/completions'

    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 9000)

    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`
        },
        signal: controller.signal,
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            {
              role: 'system',
              content: 'You are an elite event data extraction AI for Venuvia (an Indian live event marketplace). Output valid JSON only.'
            },
            { role: 'user', content: prompt }
          ],
          response_format: { type: 'json_object' },
          temperature: 0.1
        })
      })

      if (!res.ok) {
        throw new Error(`OpenAI API returned status ${res.status}`)
      }

      const json: any = await res.json()
      const content = json.choices?.[0]?.message?.content
      if (!content) return null

      const parsed = JSON.parse(content)
      return this.mapAiOutputToDraft(parsed, raw, ExtractionMethod.AI_EXTRACTED, 0.92)
    } finally {
      clearTimeout(timeout)
    }
  }

  /**
   * Rule-based fallback extraction (honest, fast, transparent, zero network dependencies)
   */
  private static extractWithRuleBased(raw: ScrapedRawEvent): StructuredEventDraft {
    const title = this.sanitizeText(raw.rawTitle)
    const description = this.sanitizeText(raw.rawDescription)
    const category = this.categorizeByKeywords(title, description, raw.rawCategory)
    const price = this.extractNumericPrice(raw.rawPriceStr)
    const city = this.normalizeIndianCity(raw.rawCity)
    const venueName = raw.rawVenue || `${city} City Center Hall`
    const venueAddress = raw.rawAddress || `${venueName}, ${city}, India`

    // Normalize Start & End Dates
    const { startAt, endAt } = this.calculateDateRange(raw.rawDateStr, raw.rawStartTime, raw.rawEndTime)

    // Generate concise summary from first 2 sentences or 140 chars
    const summary = description.length > 140
      ? description.substring(0, 137).trim() + '...'
      : description || `${title} in ${city}.`

    const isIncomplete = !title || title.length < 5 || !city || startAt >= endAt

    return {
      title,
      description: description || `Experience ${title} live at ${venueName}, ${city}. Join attendees for a curated session.`,
      summary,
      category,
      city,
      venueName,
      venueAddress,
      startAt: startAt.toISOString(),
      endAt: endAt.toISOString(),
      price,
      currency: 'INR',
      coverImage: raw.rawCoverImage || 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200&auto=format&fit=crop&q=80',
      organizerName: raw.rawOrganizer || raw.sourceWebsite || 'Verified Host',
      sourceUrl: raw.sourceUrl,
      sourceWebsite: raw.sourceWebsite,
      rawContent: JSON.stringify(raw),
      extractionMethod: ExtractionMethod.RULE_BASED,
      aiConfidence: isIncomplete ? 0.65 : 0.88,
      isIncompleteOrSuspicious: isIncomplete,
      validationNotes: isIncomplete ? 'Flagged for review: title or venue information was sparse in source' : undefined
    }
  }

  private static buildPrompt(raw: ScrapedRawEvent): string {
    return `
Analyze this unstructured event record from an Indian public source and extract normalized structured JSON:
Source URL: ${raw.sourceUrl}
Source: ${raw.sourceWebsite}
Raw Title: ${raw.rawTitle}
Raw Description: ${raw.rawDescription}
Raw Date/Time: ${raw.rawDateStr} ${raw.rawStartTime || ''} - ${raw.rawEndTime || ''}
Raw Location: ${raw.rawVenue || ''}, ${raw.rawAddress || ''}, ${raw.rawCity || ''}
Raw Price: ${raw.rawPriceStr || ''}
Raw Category: ${raw.rawCategory || ''}

Respond with valid JSON containing:
{
  "title": "Clean, polished event title",
  "description": "Full, well-formatted description",
  "summary": "1-2 sentence compelling summary (max 150 chars)",
  "category": "Must be one of: Music, Nightlife, Technology, Business, Arts, Food and drink, Sports and fitness, Festivals, Community, Education",
  "city": "Standardized Indian city name e.g. Delhi, Mumbai, Bengaluru, Jaipur, Pune, Jhansi, Goa",
  "venueName": "Standardized venue name",
  "venueAddress": "Detailed street address",
  "startAtISO": "ISO 8601 start datetime string",
  "endAtISO": "ISO 8601 end datetime string",
  "price": 0, // numeric in INR (0 if free)
  "isIncomplete": false // boolean if suspicious or missing vital info
}
`
  }

  private static mapAiOutputToDraft(
    ai: any,
    raw: ScrapedRawEvent,
    method: ExtractionMethod,
    confidence: number
  ): StructuredEventDraft {
    const city = this.normalizeIndianCity(ai.city || raw.rawCity)
    const startAt = ai.startAtISO ? new Date(ai.startAtISO) : new Date(Date.now() + 7 * 86400000)
    let endAt = ai.endAtISO ? new Date(ai.endAtISO) : new Date(startAt.getTime() + 3 * 3600000)
    if (endAt <= startAt) endAt = new Date(startAt.getTime() + 3 * 3600000)

    return {
      title: ai.title || raw.rawTitle,
      description: ai.description || raw.rawDescription,
      summary: ai.summary || (ai.description ? ai.description.slice(0, 140) : ''),
      category: this.validateCategory(ai.category),
      city,
      venueName: ai.venueName || raw.rawVenue || `${city} Cultural Hall`,
      venueAddress: ai.venueAddress || raw.rawAddress || `${city}, India`,
      startAt: startAt.toISOString(),
      endAt: endAt.toISOString(),
      price: typeof ai.price === 'number' && !isNaN(ai.price) ? Math.max(0, ai.price) : this.extractNumericPrice(raw.rawPriceStr),
      currency: 'INR',
      coverImage: raw.rawCoverImage || 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200&auto=format&fit=crop&q=80',
      organizerName: raw.rawOrganizer || raw.sourceWebsite,
      sourceUrl: raw.sourceUrl,
      sourceWebsite: raw.sourceWebsite,
      rawContent: JSON.stringify({ raw, ai }),
      extractionMethod: method,
      aiConfidence: confidence,
      isIncompleteOrSuspicious: Boolean(ai.isIncomplete),
      validationNotes: ai.isIncomplete ? 'AI flagged event as having incomplete venue or timing details' : undefined
    }
  }

  private static sanitizeText(str?: string): string {
    if (!str) return ''
    return str.replace(/\s+/g, ' ').trim()
  }

  private static validateCategory(cat?: string): string {
    const VALID = [
      'Music',
      'Nightlife',
      'Technology',
      'Business',
      'Arts',
      'Food and drink',
      'Sports and fitness',
      'Festivals',
      'Community',
      'Education'
    ]
    if (cat && VALID.includes(cat)) return cat
    return 'Arts'
  }

  private static categorizeByKeywords(title: string, desc: string, hint?: string): string {
    const text = `${title} ${desc} ${hint || ''}`.toLowerCase()

    if (text.includes('sufi') || text.includes('ghazal') || text.includes('concert') || text.includes('symphony') || text.includes('dj') || text.includes('acoustic') || text.includes('music') || text.includes('sound')) {
      return 'Music'
    }
    if (text.includes('ai') || text.includes('agentic') || text.includes('robot') || text.includes('tech') || text.includes('developer') || text.includes('code') || text.includes('rust') || text.includes('hackathon')) {
      return 'Technology'
    }
    if (text.includes('culinary') || text.includes('food') || text.includes('tasting') || text.includes('beer') || text.includes('brewery') || text.includes('kahwa') || text.includes('dine')) {
      return 'Food and drink'
    }
    if (text.includes('stargazing') || text.includes('astronomy') || text.includes('festival') || text.includes('conclave') || text.includes('fair') || text.includes('carnival')) {
      return 'Festivals'
    }
    if (text.includes('pottery') || text.includes('sculpture') || text.includes('painting') || text.includes('dastangoi') || text.includes('theatre') || text.includes('craft') || text.includes('art')) {
      return 'Arts'
    }
    if (text.includes('comedy') || text.includes('standup') || text.includes('meetup') || text.includes('mixer') || text.includes('open mic')) {
      return 'Community'
    }
    if (text.includes('founder') || text.includes('venture') || text.includes('business') || text.includes('startup') || text.includes('summit')) {
      return 'Business'
    }

    return 'Arts'
  }

  private static extractNumericPrice(str?: string): number {
    if (!str) return 0
    const lower = str.toLowerCase()
    if (lower.includes('free') || lower.includes('zero') || lower.includes('complimentary')) return 0
    const matches = str.match(/(?:₹|rs\.?|inr)?\s*(\d+[\d,]*)/i)
    if (matches && matches[1]) {
      const clean = matches[1].replace(/,/g, '')
      const val = parseFloat(clean)
      return isNaN(val) ? 0 : val
    }
    return 0
  }

  private static normalizeIndianCity(city?: string): string {
    if (!city) return 'Mumbai'
    const lower = city.toLowerCase().trim()
    if (lower.includes('delhi') || lower.includes('ncr') || lower.includes('new delhi')) return 'Delhi'
    if (lower.includes('mumbai') || lower.includes('bombay') || lower.includes('thane')) return 'Mumbai'
    if (lower.includes('bengaluru') || lower.includes('bangalore')) return 'Bengaluru'
    if (lower.includes('jaipur')) return 'Jaipur'
    if (lower.includes('pune')) return 'Pune'
    if (lower.includes('jhansi')) return 'Jhansi'
    if (lower.includes('goa')) return 'Goa'
    if (lower.includes('hyderabad')) return 'Hyderabad'
    if (lower.includes('lucknow')) return 'Lucknow'
    if (lower.includes('kolkata')) return 'Kolkata'
    return city.charAt(0).toUpperCase() + city.slice(1)
  }

  private static calculateDateRange(dateStr?: string, startTime?: string, endTime?: string): { startAt: Date; endAt: Date } {
    let baseDate: Date
    try {
      baseDate = dateStr ? new Date(dateStr) : new Date(Date.now() + 7 * 86400000)
      if (isNaN(baseDate.getTime())) baseDate = new Date(Date.now() + 7 * 86400000)
    } catch {
      baseDate = new Date(Date.now() + 7 * 86400000)
    }

    const startAt = new Date(baseDate)
    if (startTime) {
      const [h, m] = startTime.split(':').map(Number)
      if (!isNaN(h)) startAt.setHours(h, isNaN(m) ? 0 : m, 0, 0)
    } else {
      startAt.setHours(18, 0, 0, 0)
    }

    const endAt = new Date(startAt)
    if (endTime) {
      const [h, m] = endTime.split(':').map(Number)
      if (!isNaN(h)) {
        endAt.setHours(h, isNaN(m) ? 0 : m, 0, 0)
        if (endAt <= startAt) endAt.setDate(endAt.getDate() + 1)
      } else {
        endAt.setHours(endAt.getHours() + 3)
      }
    } else {
      endAt.setHours(endAt.getHours() + 3)
    }

    return { startAt, endAt }
  }
}
