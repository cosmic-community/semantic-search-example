'use client'

import { useState } from 'react'
import Link from 'next/link'
import type { SearchResult } from '@/types'

export default function SemanticSearch() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [hasSearched, setHasSearched] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = query.trim()
    if (!trimmed) return

    setLoading(true)
    setError('')
    setHasSearched(true)

    try {
      const res = await fetch('/api/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: trimmed }),
      })

      if (!res.ok) {
        throw new Error('Search failed')
      }

      const data = await res.json()
      setResults(Array.isArray(data.results) ? data.results : [])
    } catch (err) {
      console.error(err)
      setError('Something went wrong. Please try again.')
      setResults([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit} className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
          <svg
            className="h-5 w-5 text-slate-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ask anything, e.g. how does semantic search work?"
          className="w-full rounded-xl border border-slate-300 bg-white py-4 pl-12 pr-28 text-slate-900 shadow-sm outline-none transition-colors placeholder:text-slate-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
        />
        <button
          type="submit"
          disabled={loading}
          className="absolute inset-y-0 right-0 my-2 mr-2 inline-flex items-center rounded-lg bg-brand-600 px-4 text-sm font-medium text-white transition-colors hover:bg-brand-700 disabled:opacity-60"
        >
          {loading ? 'Searching…' : 'Search'}
        </button>
      </form>

      {error && (
        <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}

      {hasSearched && !loading && !error && results.length === 0 && (
        <p className="mt-6 text-center text-sm text-slate-500">
          No results found. Try rephrasing your question.
        </p>
      )}

      {results.length > 0 && (
        <div className="mt-6 space-y-3">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
            {results.length} result{results.length !== 1 ? 's' : ''} ranked by meaning
          </p>
          {results.map((result) => (
            <Link
              key={result.object_id}
              href={`/docs/${result.slug}`}
              className="group flex flex-col rounded-xl border border-slate-200 bg-white p-4 text-left transition-all hover:border-brand-300 hover:shadow-sm"
            >
              <div className="mb-1 flex items-center justify-between gap-3">
                <h4 className="font-semibold text-slate-900 transition-colors group-hover:text-brand-600">
                  {result.slug}
                </h4>
                <span className="shrink-0 rounded-full bg-brand-50 px-2 py-0.5 font-mono text-xs text-brand-700">
                  {(result.score * 100).toFixed(0)}% match
                </span>
              </div>
              {result.snippet && (
                <p className="line-clamp-2 text-sm text-slate-600">{result.snippet}</p>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}