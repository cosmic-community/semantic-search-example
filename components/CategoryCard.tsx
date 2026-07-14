import Link from 'next/link'
import type { Category } from '@/types'
import { getCategoryName, getCategoryDescription } from '@/lib/utils'

export default function CategoryCard({ category }: { category: Category }) {
  if (!category) return null

  const name = getCategoryName(category)
  const description = getCategoryDescription(category)

  return (
    <Link
      href={`/categories/${category.slug}`}
      className="group flex flex-col rounded-xl border border-slate-200 bg-white p-6 transition-all hover:border-brand-300 hover:shadow-md"
    >
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
        🏷️
      </div>
      <h3 className="mb-1 text-lg font-semibold text-slate-900 transition-colors group-hover:text-brand-600">
        {name}
      </h3>
      {description && (
        <p className="text-sm leading-relaxed text-slate-600">{description}</p>
      )}
    </Link>
  )
}