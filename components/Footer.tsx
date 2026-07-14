export default function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-5xl px-4 py-8 text-sm text-slate-500 sm:px-6">
        <p>
          A demo of{' '}
          <a
            href="https://www.cosmicjs.com/docs/api/content-rag"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-brand-600 hover:underline"
          >
            Cosmic Content RAG semantic search
          </a>
          . Search your content by meaning instead of exact keywords.
        </p>
      </div>
    </footer>
  )
}