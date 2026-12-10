import { withSocialMetadata } from '@/lib/seo'
import type { Metadata } from 'next'
import { getToolBySlug } from '@/lib/toolsRegistry'
import { ToolLayout } from '@/components/tools/ToolLayout'
import { WordToPdfClient } from './WordToPdfClient'

const tool = getToolBySlug('word-to-pdf')!

export async function generateMetadata(): Promise<Metadata> {
  return withSocialMetadata({
    title: "Word to PDF Online Free — Convert DOCX to PDF",
    description: "Convert DOCX or DOC to PDF for free. Conversion starts in your browser, with an online fallback for eligible files up to 4 MB. Check the layout before sharing.",
    keywords: tool.keywords,
    openGraph: {
      title: "Word to PDF Online Free — Convert DOCX to PDF | PDF and Image",
      description: "Convert DOCX or DOC to PDF for free. Conversion starts in your browser, with an online fallback for eligible files up to 4 MB. Check the layout before sharing.",
    },
    twitter: {
      title: "Word to PDF Online Free — Convert DOCX to PDF | PDF and Image",
      description: "Convert DOCX or DOC to PDF for free. Conversion starts in your browser, with an online fallback for eligible files up to 4 MB. Check the layout before sharing.",
    },
    alternates: { canonical: `/${tool.slug}` },
  }, '/word-to-pdf')
}

const HOW_TO_STEPS = [
  'Click "Select File" or drag and drop your Word document (.docx or .doc).',
  'Click "Convert to PDF" to start the conversion.',
  'Download the PDF and compare the page count, fonts, tables and page breaks with the original.',
]

const FAQS = [
  { q: 'Does it support both .doc and .docx files?', a: 'Yes, both .doc (older Word format) and .docx (modern format) files are supported.' },
  { q: 'Will my formatting be preserved?', a: 'Simple text, tables, images, headers and footers can carry over, but layouts can shift. The browser uses substitute fonts for Calibri, Cambria, Arial and Times New Roman, which can change line and page breaks. Check the exported PDF before sharing.' },
  { q: 'Is there a file size limit?', a: 'The picker accepts files up to 100 MiB. The Adobe PDF Services fallback accepts files up to 4 MB (4,000,000 bytes). It can run automatically after an eligible browser failure, or when you choose the online retry.' },
  { q: 'Can I convert password-protected Word files?', a: 'Password-protected files cannot be converted. Please remove the password protection first.' },
]

export default function WordToPdfPage() {
  return (
    <ToolLayout tool={tool} howToSteps={HOW_TO_STEPS} faqs={FAQS} browserFirstNotice="Conversion starts on your device. Eligible files up to 4 MB may be sent automatically to Adobe PDF Services if browser conversion fails. Choosing the online retry also sends the file. Do not select a document that must stay on your device.">
      <WordToPdfClient />
      <section className="mt-8 rounded-xl border border-brand-100 bg-white p-5">
        <h2 className="text-xl font-semibold text-gray-900">Try a two-page Word document</h2>
        <p className="my-3 text-sm leading-relaxed text-gray-600">Convert the sample and check that Workshop schedule and its table stay on page one, Setup checklist starts on page two, and the running header and footer appear on both pages.</p>
        <a className="font-medium text-brand-700 underline underline-offset-4" href="/examples/word-to-pdf-layout.docx" download>Download the sample DOCX</a>
      </section>
    </ToolLayout>
  )
}
