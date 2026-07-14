import Link from 'next/link'
import type { Doc } from '@/types'
import { getDocTitle, getDocSummary, getDocType, getDocCategory } from '@/lib/utils'
import { getCategoryName } from '@/lib/utils'
import DocTypeBadge from '@/components/DocTypeBadge'

export default function DocCard({ doc }: { doc: Doc }) {
  if (!doc) return null

  const title = getDocTitle(doc)
  const summary = getDocSummary(doc)
  const docType = getDocType(doc)
  const category = getDocCategory(doc)

  return (
    <Link
      href={`/docs/${doc.slug}`}
      className="group flex flex-col rounded-xl border border-slate-200 bg-white p-5 transition-all hover:border-brand-300 hover:shadow-md"
    >
      <div className="mb-3 flex flex-wrap items-center gap-2">
        {docType && <DocTypeBadge label={docType} />}
        {category && (
          <span className="text-xs font-medium text-slate-500">
            {getCategoryName(category)}
          </span>
        )}
      </div>
      <h3 className="mb-2 text-base font-semibold text-slate-900 transition-colors group-hover:text-brand-600">
        {title}
      </h3>
      {summary && (
        <p className="line-clamp-3 text-sm leading-relaxed text-slate-600">
          {summary}
        </p>
      )}
      <span className="mt-4 inline-flex items-center text-sm font-medium text-brand-600">
        Read more
        <svg
          className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-0.5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </span>
    </Link>
  )
}