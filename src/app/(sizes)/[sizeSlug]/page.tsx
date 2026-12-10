import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { withSocialMetadata } from '@/lib/seo'
import { getToolBySlug } from '@/lib/toolsRegistry'
import { SIZE_PAGES, getSizePage } from '@/lib/sizePages'
import { ToolLayout } from '@/components/tools/ToolLayout'
import { CompressImageClient } from '@/app/(image)/compress-image/CompressImageClient'
import { CompressPdfClient } from '@/app/(pdf)/compress-pdf/CompressPdfClient'
import { JpgToPdfClient } from '@/app/(pdf)/jpg-to-pdf/JpgToPdfClient'

// Only the slugs in SIZE_PAGES exist; anything else at this level is a 404.
export const dynamicParams = false

export function generateStaticParams() {
  return SIZE_PAGES.map(p => ({ sizeSlug: p.slug }))
}

const BASE_TOOL = { image: 'compress-image', pdf: 'compress-pdf', jpgpdf: 'jpg-to-pdf' } as const

type Props = { params: Promise<{ sizeSlug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getSizePage((await params).sizeSlug)
  if (!page) return {}
  return withSocialMetadata({
    title: page.title,
    description: page.metaDescription,
    keywords: page.keywords,
    alternates: { canonical: `/${page.slug}` },
  }, `/${page.slug}`)
}

export default async function SizePage({ params }: Props) {
  const page = getSizePage((await params).sizeSlug)
  if (!page) notFound()

  const base = getToolBySlug(BASE_TOOL[page.kind])!
  // Reuse the base tool's layout, schema and related tools under this page's own URL and heading.
  const tool = { ...base, slug: page.slug, name: page.h1, description: page.intro, keywords: page.keywords }
  const siblings = SIZE_PAGES.filter(p => p.kind === page.kind && p.slug !== page.slug)

  return (
    <ToolLayout tool={tool} howToTitle={`How to ${page.h1.toLowerCase()}`} howToSteps={page.steps} faqs={page.faqs}>
      {page.kind === 'image' && <CompressImageClient initialTargetKb={page.targetKb} />}
      {page.kind === 'pdf' && <CompressPdfClient initialTargetKb={page.targetKb} />}
      {page.kind === 'jpgpdf' && <JpgToPdfClient initialMaxKb={page.targetKb} />}

      <section className="mt-8 space-y-3" aria-labelledby="size-guide">
        <h2 id="size-guide" className="text-xl font-semibold text-gray-900">{page.guideTitle}</h2>
        {page.guide.map(p => <p key={p} className="text-gray-700 leading-relaxed">{p}</p>)}
        <p className="text-gray-700 leading-relaxed">
          Need a different limit? Use the full <Link className="text-brand-700 underline" href={`/${base.slug}`}>{base.name}</Link> tool
          {page.kind === 'jpgpdf' ? 'and choose any limit, or no limit.' : 'and enter any size.'}
        </p>
      </section>

      {siblings.length > 0 && (
        <nav aria-label="Other sizes" className="mt-6">
          <h2 className="text-base font-semibold text-gray-900 mb-2">Other common sizes</h2>
          <ul className="flex flex-wrap gap-2">
            {siblings.map(s => (
              <li key={s.slug}>
                <Link href={`/${s.slug}`} className="inline-block rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-gray-700 hover:border-brand-500 hover:text-brand-700">
                  {s.h1}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </ToolLayout>
  )
}
