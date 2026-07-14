import { NextResponse } from 'next/server'
import type { SearchApiResponse } from '@/types'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const query: string = typeof body?.query === 'string' ? body.query.trim() : ''

    if (!query) {
      return NextResponse.json({ results: [] } as SearchApiResponse)
    }

    const bucketSlug = process.env.COSMIC_BUCKET_SLUG as string
    const writeKey = process.env.COSMIC_WRITE_KEY as string

    const res = await fetch(
      `https://workers.cosmicjs.com/v3/buckets/${bucketSlug}/ai/search`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${writeKey}`,
        },
        body: JSON.stringify({
          query,
          type: 'docs',
          limit: 10,
        }),
      }
    )

    if (!res.ok) {
      const text = await res.text()
      console.error('Semantic search error:', res.status, text)
      return NextResponse.json(
        { error: 'Semantic search request failed' },
        { status: 500 }
      )
    }

    const data = (await res.json()) as SearchApiResponse
    return NextResponse.json(data)
  } catch (error) {
    console.error('Search route error:', error)
    return NextResponse.json(
      { error: 'Failed to perform search' },
      { status: 500 }
    )
  }
}