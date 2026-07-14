import { getAllDocs } from '@/lib/cosmic'
import DocCard from '@/components/DocCard'
import SemanticSearch from '@/components/SemanticSearch'

export const metadata = {
  title: 'Docs — Semantic Search Example',
}

export default async function DocsPage() {
  const docs = await getAllDocs()

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Documentation
        </h1>
        <p className="mt-2 text-slate-600">
          Browse all docs, or search below to find answers by meaning.
        </p>
      </div>

      <div className="mb-10 max-w-2xl">
        <SemanticSearch />
      </div>

      {docs.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {docs.map((doc) => (
            <DocCard key={doc.id} doc={doc} />
          ))}
        </div>
      ) : (
        <p className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-500">
          No docs found. Add some in your Cosmic bucket to get started.
        </p>
      )}
    </div>
  )
}