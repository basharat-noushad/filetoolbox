import { withSocialMetadata } from '@/lib/seo'
import type { Metadata } from 'next'
import Link from 'next/link'
import { getToolBySlug } from '@/lib/toolsRegistry'
import { ToolLayout } from '@/components/tools/ToolLayout'
import { PdfToTextClient } from './PdfToTextClient'

const tool = getToolBySlug('pdf-to-text')!

export async function generateMetadata(): Promise<Metadata> {
  return withSocialMetadata({
    title: "PDF to Text Converter Online Free",
    description: "Convert a PDF with selectable text to a UTF-8 TXT file. Copy or download the text for free in your browser. For image-only scans, use OCR instead.",
    keywords: tool.keywords,
    alternates: { canonical: `/${tool.slug}` },
  }, '/pdf-to-text')
}

const HOW_TO_STEPS = [
  "Choose a PDF up to 50 MB. If you can highlight words in your PDF viewer, the document already contains selectable text.",
  "Click \"Extract Text\" and the tool reads every page directly in your browser.",
  "Copy the text or download it as a .txt file. Turn page separators on or off first if you like.",
]

const FAQS = [
  { q: "Is this PDF to text converter free?", a: "Yes. It is free with no sign-up, no watermark and no page limit beyond your browser's memory." },
  { q: "Is my PDF uploaded anywhere?", a: "No. The text is read from the file locally with PDF.js, so the PDF never leaves your device." },
  { q: "Why did I get little or no text?", a: "The PDF is probably a scan or a photo, which contains images of text rather than real text. Use our OCR PDF tool to read scanned pages instead." },
  { q: "Will the layout be preserved?", a: "Lines and paragraphs are rebuilt from the position of each word, so normal documents read well. Tables and multi-column pages can come out with columns interleaved, because .txt has no layout." },
  { q: "Can I convert a password-protected PDF to text?", a: "Not directly. Remove the password first with our Unlock PDF tool (you need to know the password), then extract the text." },
  { q: "What encoding is the .txt file?", a: "UTF-8, so accented letters and non-Latin scripts are kept as long as the PDF stores them as real text." },
]

export default function PdfToTextPage() {
  return (
    <ToolLayout tool={tool} howToSteps={HOW_TO_STEPS} faqs={FAQS}>
      <p className="mb-4 text-sm text-gray-700">
        Can&apos;t highlight any words in your PDF viewer? Use <Link className="underline" href="/ocr-pdf">OCR for an image-only scan</Link> instead.
      </p>
      <PdfToTextClient />
      <section aria-labelledby="pdf-text-sample" className="mt-6 space-y-3 text-sm text-gray-700">
        <h2 id="pdf-text-sample" className="text-xl font-semibold text-gray-900">Try PDF to Text with a sample</h2>
        <p>Extract this two-page sample with page separators enabled. Compare the result with the expected TXT file, including the accented letters. Page styling is not part of plain text.</p>
        <ul className="flex flex-wrap gap-x-4 gap-y-2">
          <li><a className="underline" href="/examples/pdf-to-text-sample.pdf" download>Download the sample PDF</a></li>
          <li><a className="underline" href="/examples/pdf-to-text-expected.txt" download>Download the expected TXT</a></li>
        </ul>
      </section>
    </ToolLayout>
  )
}
