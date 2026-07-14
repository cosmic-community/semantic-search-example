import Link from 'next/link'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white">
            🔍
          </span>
          <span className="text-lg font-semibold text-slate-900">
            Semantic Search
          </span>
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium text-slate-600">
          <Link href="/docs" className="transition-colors hover:text-brand-600">
            Docs
          </Link>
          <Link href="/categories" className="transition-colors hover:text-brand-600">
            Categories
          </Link>
          <a
            href="https://www.cosmicjs.com/docs/api/content-rag"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden transition-colors hover:text-brand-600 sm:inline"
          >
            API Docs
          </a>
        </nav>
      </div>
    </header>
  )
}