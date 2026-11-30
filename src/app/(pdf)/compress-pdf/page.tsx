import type { Metadata } from 'next'
import { getToolBySlug } from '@/lib/toolsRegistry'
import { withSocialMetadata } from '@/lib/seo'
import { ToolLayout } from '@/components/tools/ToolLayout'
import { CompressPdfClient } from './CompressPdfClient'

const tool = getToolBySlug('compress-pdf')!

export async function generateMetadata(): Promise<Metadata> {
  return withSocialMetadata({
    title: "Compress PDF to 100KB, 200KB, 1MB Online",
    description: "Compress a PDF online for free. Use lossless mode to keep text, or pick a target size like 200 KB or 1 MB for email. Runs in your browser.",
    keywords: tool.keywords,
    alternates: { canonical: '/compress-pdf' },
  }, '/compress-pdf')
}

const HOW_TO_STEPS = [
  "Select one PDF up to 50 MB. Keep your original document, especially if it contains signatures.",
  "Choose Lossless to keep text selectable, or Target size and pick 100 KB, 200 KB, 500 KB, 1 MB, 2 MB or a custom value.",
  "Click compress, check the reported size, and download compressed.pdf. If the target is out of reach, you get the smallest result and its size."
]
const FAQS = [
  {
    "q": "How do I compress a PDF to 200 KB?",
    "a": "For a form with a 200 KB upload limit, choose Target size, select 200 KB and compress. Check the reported size and open the download to make sure small text is readable. If the result is still above the limit, try extracting only the pages the form asks for and compress those."
  },
  {
    "q": "Can I compress a PDF for email?",
    "a": "Yes. Most email services allow attachments of 20 to 25 MB, so 1 MB or 2 MB is usually plenty and keeps pages readable. Use 100 KB or 200 KB only for strict upload forms."
  },
  {
    "q": "What do I lose in Target size mode?",
    "a": "If lossless compression already fits, the tool keeps the text. Otherwise it converts pages to images at the original page sizes, and the result loses selectable text, links, bookmarks and form fields. Choose Lossless if you must keep selectable text."
  },
  {
    "q": "Why is my PDF not getting smaller in Lossless mode?",
    "a": "Lossless mode only rewrites the PDF structure and does not touch images. Many PDFs and scans are already compact, so the tool keeps the original when there is no gain. Switch to Target size for a stronger reduction."
  },
  {
    "q": "Is my PDF uploaded anywhere?",
    "a": "No. Both modes run in your browser and the file never leaves your device. Very large PDFs may be slow or run out of memory on phones."
  },
  {
    "q": "Can I compress a password-protected PDF?",
    "a": "Not directly. Remove the password first with the Unlock PDF tool, if you are authorized to modify the file, then compress the unlocked copy."
  }
]

export default function Page() {
  return (
    <ToolLayout tool={tool} howToTitle="How to compress a PDF to a target size" howToSteps={HOW_TO_STEPS} faqs={FAQS}>
      <CompressPdfClient />
      <section className="mt-8 space-y-3" aria-labelledby="sample-compression">
        <h2 id="sample-compression" className="text-xl font-semibold">Try the 200 KB setting on a sample PDF</h2>
        <p>In a desktop Chrome test, the tool reported 192.2 KB for this 445 KB one-page sample. Your browser may give a slightly different size.</p>
        <p>Download the sample, select Target size and choose 200 KB. After converting, open the result and read the application reference and the smallest line near the bottom of the form.</p>
        <a className="text-brand-700 underline" href="/examples/pdf-compression-sample.pdf" download>Download the sample application attachment</a>
      </section>
    </ToolLayout>
  )
}
