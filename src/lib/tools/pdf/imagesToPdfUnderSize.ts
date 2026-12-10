import { imagesToPdf } from './imagesToPdf'
import { compressToTargetSize } from '@/lib/tools/image/targetSize'

export interface UnderSizeResult {
  blob: Blob
  /** true when the PDF is at or under maxBytes */
  reached: boolean
  /** true when at least one image had to be made smaller in pixels */
  downscaled: boolean
}

async function dimensions(file: File): Promise<[number, number]> {
  const bmp = await createImageBitmap(file)
  const size: [number, number] = [bmp.width, bmp.height]
  bmp.close()
  return size
}

/** Re-encode any non-JPEG as JPEG (white background) so every page can be size-tuned. */
async function asJpeg(file: File): Promise<File> {
  if (file.type === 'image/jpeg') return file
  const bmp = await createImageBitmap(file)
  const canvas = document.createElement('canvas')
  canvas.width = bmp.width
  canvas.height = bmp.height
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.drawImage(bmp, 0, 0)
  bmp.close()
  const blob = await new Promise<Blob | null>(res => canvas.toBlob(res, 'image/jpeg', 0.92))
  if (!blob) throw new Error(`Could not convert "${file.name}".`)
  return new File([blob], file.name.replace(/\.[^.]+$/, '') + '.jpg', { type: 'image/jpeg' })
}

// PDF structure per file and per page, measured generously so the first attempt usually fits.
const BASE_OVERHEAD = 1500
const PAGE_OVERHEAD = 600
const MAX_ATTEMPTS = 4

/**
 * Build a PDF from images that is at most `maxBytes` (decimal: 200 KB = 200,000 bytes).
 * The size budget is split evenly across pages; each image is JPEG-compressed to its share
 * (lowering quality first, then pixel size). Pages keep the original image dimensions.
 */
export async function imagesToPdfUnderSize(files: File[], maxBytes: number): Promise<UnderSizeResult> {
  const pageSizes = await Promise.all(files.map(dimensions))
  const jpegs = await Promise.all(files.map(asJpeg))
  let budget = maxBytes - BASE_OVERHEAD - PAGE_OVERHEAD * files.length
  let last: UnderSizeResult | null = null

  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
    const perImage = Math.max(2000, Math.floor(budget / files.length))
    const compressed: File[] = []
    let downscaled = false
    for (const f of jpegs) {
      const r = await compressToTargetSize(f, perImage, 'image/jpeg')
      downscaled ||= r.downscaled
      compressed.push(new File([r.blob], f.name, { type: 'image/jpeg' }))
    }
    const blob = await imagesToPdf(compressed, pageSizes)
    last = { blob, reached: blob.size <= maxBytes, downscaled }
    if (last.reached) return last
    budget = Math.floor(budget * (maxBytes / blob.size) * 0.95)
  }
  return last!
}
