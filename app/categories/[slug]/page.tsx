// app/categories/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getCategoryBySlug, getDocsByCategoryId } from '@/lib/cosmic'
import { getCategoryName, getCategoryDescription } from '@/lib/utils'
import DocCard from '@/components/DocCard'

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const category = await getCategoryBySlug(slug)

  if (!category) {
    notFound()
  }

  const name = getCategoryName(category)
  const description = getCategoryDescription(category)
  const docs = await getDocsByCategoryId(category.id)

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <Link
        href="/categories"
        className="mb-6 inline-flex items-center text-sm font-medium text-brand-600 hover:underline"
      >
        <svg className="mr-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to categories
      </Link>

      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          {name}
        </h1>
        {description && <p className="mt-2 text-slate-600">{description}</p>}
      </div>

      {docs.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {docs.map((doc) => (
            <DocCard key={doc.id} doc={doc} />
          ))}
        </div>
      ) : (
        <p className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-500">
          No docs in this category yet.
        </p>
      )}
    </div>
  )
}