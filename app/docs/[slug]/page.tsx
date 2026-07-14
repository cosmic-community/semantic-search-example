// app/docs/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { marked } from 'marked'
import { getDocBySlug } from '@/lib/cosmic'
import { getMetafieldValue } from '@/lib/cosmic'
import {
  getDocTitle,
  getDocSummary,
  getDocType,
  getDocCategory,
  getCategoryName,
} from '@/lib/utils'
import DocTypeBadge from '@/components/DocTypeBadge'

export default async function DocPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const doc = await getDocBySlug(slug)

  if (!doc) {
    notFound()
  }

  const title = getDocTitle(doc)
  const summary = getDocSummary(doc)
  const docType = getDocType(doc)
  const category = getDocCategory(doc)
  const content = getMetafieldValue(doc.metadata?.content)
  const contentHtml = content ? await marked.parse(content) : ''

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Link
        href="/docs"
        className="mb-6 inline-flex items-center text-sm font-medium text-brand-600 hover:underline"
      >
        <svg className="mr-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to docs
      </Link>

      <div className="mb-4 flex flex-wrap items-center gap-2">
        {docType && <DocTypeBadge label={docType} />}
        {category && (
          <Link
            href={`/categories/${category.slug}`}
            className="text-sm font-medium text-slate-500 hover:text-brand-600"
          >
            {getCategoryName(category)}
          </Link>
        )}
      </div>

      <h1 className="text-3xl font-bold tracking-tight text-slate-900">{title}</h1>

      {summary && (
        <p className="mt-3 text-lg leading-relaxed text-slate-600">{summary}</p>
      )}

      {contentHtml && (
        <div className="prose prose-slate mt-8 max-w-none prose-headings:font-semibold prose-a:text-brand-600">
          <div dangerouslySetInnerHTML={{ __html: contentHtml }} />
        </div>
      )}
    </div>
  )
}