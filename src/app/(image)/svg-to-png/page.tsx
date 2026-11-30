import { withSocialMetadata } from '@/lib/seo'
import type { Metadata } from 'next'
import { getToolBySlug } from '@/lib/toolsRegistry'
import { ToolLayout } from '@/components/tools/ToolLayout'
import { SvgToPngClient } from './SvgToPngClient'

const tool = getToolBySlug('svg-to-png')!

export async function generateMetadata(): Promise<Metadata> {
  return withSocialMetadata({
    title: "SVG to PNG Converter Online Free — Custom Size",
    description: "Convert SVG to PNG online for free in seconds. Set a custom width or height for your image, then download the PNG. No sign-up required.",
    keywords: tool.keywords,
    openGraph: {
      title: 'SVG to PNG Converter Free Online | PDF and Image',
      description: 'Convert SVG vector files to PNG images online for free. Set custom dimensions for the output.',
    },
    twitter: {
      title: 'SVG to PNG Converter Free Online | PDF and Image',
      description: 'Convert SVG vector files to PNG images online for free. Set custom dimensions for the output.',
    },
    alternates: { canonical: `/${tool.slug}` },
  }, '/svg-to-png')
}

const HOW_TO_STEPS = [
  'Upload your SVG file by clicking "Select File" or dragging and dropping it into the upload area.',
  'Enter both width and height in pixels for a new size, or leave both fields blank to use the SVG\'s dimensions.',
  'Click "Convert to PNG" to generate your image and download it instantly.',
]

const FAQS = [
  {
    q: 'Why would I convert SVG to PNG?',
    a: 'SVG files are vectors and not supported everywhere. PNG is a widely compatible raster format supported by virtually all apps, browsers, and platforms.',
  },
  {
    q: 'Can I set a custom resolution for the PNG?',
    a: 'Yes. Set both width and height to keep the proportions you want. For example, to double a 200 × 100 SVG, enter 400 × 200. If you change only one dimension, the other keeps its original value.',
  },
  {
    q: 'Will the transparent background be preserved?',
    a: 'The output PNG uses a white background by default for maximum compatibility. SVG transparency is not preserved in the current conversion.',
  },
  {
    q: 'What if my SVG contains fonts or complex effects?',
    a: 'Simple SVGs convert perfectly. Complex SVGs with embedded fonts or advanced filters may render differently depending on browser support.',
  },
]

export default function SvgToPngPage() {
  return (
    <ToolLayout tool={tool} howToTitle="How to turn an SVG into a PNG" howToSteps={HOW_TO_STEPS} faqs={FAQS}>
      <SvgToPngClient />
    </ToolLayout>
  )
}
