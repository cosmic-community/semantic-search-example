export default function DocTypeBadge({ label }: { label: string }) {
  if (!label) return null

  return (
    <span className="inline-flex items-center rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-700 ring-1 ring-inset ring-brand-200">
      {label}
    </span>
  )
}