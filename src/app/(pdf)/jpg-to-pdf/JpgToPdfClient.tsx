'use client'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { FileDropzone } from '@/components/tools/FileDropzone'
import { ToolResult } from '@/components/tools/ToolResult'
import { imagesToPdf } from '@/lib/tools/pdf/imagesToPdf'
import { imagesToPdfUnderSize } from '@/lib/tools/pdf/imagesToPdfUnderSize'

interface Props {
  accept?: Record<string, string[]>
  label?: string
  sublabel?: string
  formats?: string
  /** Preselect a maximum PDF size in KB (decimal). Omit for no limit. */
  initialMaxKb?: number
}

const SIZE_OPTIONS = [100, 200, 500, 1000]
const fmtKb = (kb: number) => (kb >= 1000 ? `${kb / 1000} MB` : `${kb} KB`)
const fmtBytes = (bytes: number) => `${(bytes / 1000).toFixed(1)} KB (${bytes.toLocaleString('en-US')} bytes)`

const chip = (active: boolean) =>
  `rounded-lg border px-3 py-1.5 text-sm font-medium cursor-pointer transition-colors ${
    active ? 'border-brand-600 bg-brand-50 text-brand-700' : 'border-gray-300 bg-white text-gray-700 hover:border-brand-400'
  }`

export function JpgToPdfClient({
  accept = { 'image/jpeg': ['.jpg', '.jpeg'], 'image/png': ['.png'] },
  label = 'Drag & drop your images here',
  sublabel = 'Supports JPG, JPEG, PNG — select multiple files',
  formats = 'JPG or PNG',
  initialMaxKb,
}: Props) {
  const [files, setFiles] = useState<File[]>([])
  const [maxKb, setMaxKb] = useState<number | null>(initialMaxKb ?? null)
  const [custom, setCustom] = useState(initialMaxKb && !SIZE_OPTIONS.includes(initialMaxKb) ? String(initialMaxKb) : '')
  const [result, setResult] = useState<{ blob: Blob; label: string } | null>(null)
  const [processing, setProcessing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const customKb = Number(custom)
  const limitKb = custom ? (Number.isFinite(customKb) && customKb >= 10 ? customKb : null) : maxKb
  const pick = (kb: number | null) => { setMaxKb(kb); setCustom(''); setResult(null) }

  const handleConvert = async () => {
    if (files.length === 0) { setError('Please select at least one image.'); return }
    if (custom && limitKb === null) { setError('Enter a maximum size of at least 10 KB.'); return }
    setProcessing(true); setError(null); setResult(null)
    try {
      if (limitKb === null) {
        setResult({ blob: await imagesToPdf(files), label: `${files.length} image(s) converted to PDF!` })
      } else {
        const r = await imagesToPdfUnderSize(files, limitKb * 1000)
        const size = fmtBytes(r.blob.size)
        setResult({
          blob: r.blob,
          label: r.reached
            ? `PDF is ${size}, within your ${fmtKb(limitKb)} limit.${r.downscaled ? ' Some images were made smaller in pixels to fit.' : ''}`
            : `Could not reach ${fmtKb(limitKb)}. The smallest PDF is ${size}. Try fewer images or a larger limit.`,
        })
      }
    } catch (e) {
      setError(e instanceof Error && e.message.startsWith('Your browser') ? e.message : `Conversion failed. Please ensure all files are valid ${formats} images.`)
    } finally {
      setProcessing(false)
    }
  }

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <FileDropzone
        accept={accept}
        multiple reorderable maxFiles={20}
        onFilesSelected={f => { setFiles(f); setResult(null); setError(null) }}
        label={label}
        sublabel={sublabel}
      />

      <fieldset className="mt-5" disabled={processing} aria-describedby="pdf-max-hint">
        <legend className="text-sm font-medium text-gray-900 mb-2">Maximum PDF size</legend>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" aria-pressed={limitKb === null && !custom} className={chip(limitKb === null && !custom)} onClick={() => pick(null)}>
            No limit
          </button>
          {SIZE_OPTIONS.map(kb => (
            <button key={kb} type="button" aria-pressed={!custom && maxKb === kb} className={chip(!custom && maxKb === kb)} onClick={() => pick(kb)}>
              {fmtKb(kb)}
            </button>
          ))}
          <label className="flex items-center gap-2 text-sm text-gray-700">
            <span>Custom</span>
            <input
              type="number" inputMode="numeric" min={10} step={1} value={custom}
              onChange={e => { setCustom(e.target.value); setResult(null) }}
              className="w-24 rounded-lg border border-gray-300 px-2 py-1.5 text-sm"
              aria-label="Custom maximum size in KB" placeholder="KB"
            />
          </label>
        </div>
        <p id="pdf-max-hint" className="mt-2 text-sm text-gray-600">
          With a limit, images are compressed so the whole PDF fits. Pages keep their original size. Check small text before uploading.
        </p>
      </fieldset>

      {error && <p className="mt-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-2">{error}</p>}
      <Button onClick={handleConvert} disabled={files.length === 0 || processing} className="mt-4 w-full cursor-pointer" size="lg">
        {processing ? 'Converting…' : `Convert ${files.length > 0 ? files.length + ' image' + (files.length > 1 ? 's' : '') : ''} to PDF`}
      </Button>
      {result && <ToolResult blob={result.blob} filename="images.pdf" label={result.label} />}
    </div>
  )
}
