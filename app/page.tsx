import Link from 'next/link'
import { getAllDocs, getAllCategories } from '@/lib/cosmic'
import DocCard from '@/components/DocCard'
import CategoryCard from '@/components/CategoryCard'
import SemanticSearch from '@/components/SemanticSearch'

export default async function HomePage() {
  const [docs, categories] = await Promise.all([
    getAllDocs(),
    getAllCategories(),
  ])

  const featuredDocs = docs.slice(0, 6)

  return (
    <div>
      {/* Hero + Search */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 sm:py-24">
          <span className="mb-4 inline-flex items-center rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700 ring-1 ring-inset ring-brand-200">
            Powered by Cosmic Content RAG
          </span>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Search by meaning, not keywords
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-slate-600 sm:text-lg">
            This demo uses semantic (vector) search to find the most relevant
            docs — even when your wording differs from the content.
          </p>
          <div className="mx-auto mt-8 max-w-2xl">
            <SemanticSearch />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        {/* Categories */}
        {categories.length > 0 && (
          <section className="mb-16">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-slate-900">Categories</h2>
              <Link href="/categories" className="text-sm font-medium text-brand-600 hover:underline">
                View all
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>
          </section>
        )}

        {/* Recent docs */}
        <section>
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-slate-900">Documentation</h2>
            <Link href="/docs" className="text-sm font-medium text-brand-600 hover:underline">
              View all
            </Link>
          </div>
          {featuredDocs.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {featuredDocs.map((doc) => (
                <DocCard key={doc.id} doc={doc} />
              ))}
            </div>
          ) : (
            <p className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-500">
              No docs found yet. Add some in your Cosmic bucket to get started.
            </p>
          )}
        </section>
      </div>
    </div>
  )
}