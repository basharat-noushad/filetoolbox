import Link from 'next/link'
import { SIZE_PAGES, type SizePageKind } from '@/lib/sizePages'

const HEADINGS: Record<SizePageKind, string> = {
  image: 'Compress an image to a specific size',
  pdf: 'Compress a PDF to a specific size',
  jpgpdf: 'Convert JPG to PDF under a size limit',
}

/** Links from a parent tool to its exact-size landing pages. */
export function SizeShortcuts({ kind }: { kind: SizePageKind }) {
  const pages = SIZE_PAGES.filter(p => p.kind === kind)
  return (
    <nav aria-label="Compress to a specific size" className="mt-8">
      <h2 className="text-lg font-semibold text-gray-900 mb-2">
        {HEADINGS[kind]}
      </h2>
      <ul className="flex flex-wrap gap-2">
        {pages.map(p => (
          <li key={p.slug}>
            <Link href={`/${p.slug}`} className="inline-block rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-gray-700 hover:border-brand-500 hover:text-brand-700">
              {p.h1}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
