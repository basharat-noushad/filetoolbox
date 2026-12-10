import { withSocialMetadata } from '@/lib/seo'
import type { Metadata } from 'next'
import { getToolBySlug } from '@/lib/toolsRegistry'
import { ToolLayout } from '@/components/tools/ToolLayout'
import { JpgToPdfClient } from './JpgToPdfClient'
import { SizeShortcuts } from '@/components/tools/SizeShortcuts'

const tool = getToolBySlug('jpg-to-pdf')!

export async function generateMetadata(): Promise<Metadata> {
  return withSocialMetadata({
    title: "JPG to PDF Online Free — Convert Images to PDF",
    description: "Convert JPG to PDF online for free. Add up to 20 JPG or PNG images and download them as one PDF, with no quality loss and no sign-up.",
    keywords: tool.keywords,
    openGraph: {
      title: "JPG to PDF Online Free — Convert Images to PDF | PDF and Image",
      description: "Convert JPG to PDF online for free. Add up to 20 JPG or PNG images and download them as one PDF, with no quality loss and no sign-up.",
    },
    twitter: {
      title: "JPG to PDF Online Free — Convert Images to PDF | PDF and Image",
      description: "Convert JPG to PDF online for free. Add up to 20 JPG or PNG images and download them as one PDF, with no quality loss and no sign-up.",
    },
    alternates: { canonical: `/${tool.slug}` },
  }, '/jpg-to-pdf')
}

const HOW_TO_STEPS = [
  'Click "Select Files" or drag and drop your JPG images (multiple files supported).',
  'Drag images (or use the up/down arrows) into the order you want — pages follow the list.',
  'Optionally pick a maximum PDF size such as 200 KB for a form, then click "Convert to PDF" and download your PDF.',
]

const FAQS = [
  { q: 'How many images can I convert at once?', a: 'You can convert up to 20 images at once into a single PDF document.' },
  { q: 'Does it support PNG images too?', a: 'Yes. JPG/JPEG and PNG images are supported, and you can mix them in one PDF. Each image becomes one page.' },
  { q: 'Will the image quality be preserved?', a: 'Yes, with No limit selected. Images are embedded at their original resolution with no quality loss. If you choose a maximum size, images are compressed to fit it.' },
  { q: 'How do I convert JPG to PDF under 200 KB?', a: 'Choose 200 KB under Maximum PDF size, then convert. The size budget is shared across the images, pages keep their original dimensions, and the result shows the final size.' },
  { q: 'Can I reorder the images before converting?', a: 'Yes. Drag the handle next to each image, or use its Move up / Move down buttons. The PDF pages follow the list order.' },
  { q: 'What page size will the output PDF use?', a: 'Each page is sized to match the dimensions of the corresponding image. There is no fixed page size — the PDF adapts to each image.' },
]

export default function JpgToPdfPage() {
  return (
    <ToolLayout tool={tool} howToSteps={HOW_TO_STEPS} faqs={FAQS}>
      <JpgToPdfClient />
      <SizeShortcuts kind="jpgpdf" />
    </ToolLayout>
  )
}
