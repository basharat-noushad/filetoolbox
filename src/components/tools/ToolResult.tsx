'use client'
import { CheckCircle2, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { AdBanner } from '@/components/ads/AdBanner'
import { saveAs } from 'file-saver'

interface ToolResultProps {
  blob: Blob
  filename: string
  label?: string
  sizeLabel?: string
}

export function ToolResult({ blob, filename, label, sizeLabel }: ToolResultProps) {
  const handleDownload = () => saveAs(blob, filename)

  return (
    <div className="mt-6 border border-emerald-200 bg-emerald-50 rounded-xl p-6">
      <div className="flex items-center gap-3 mb-4">
        <CheckCircle2 className="w-6 h-6 text-emerald-600 flex-shrink-0" />
        <span className="font-semibold text-emerald-800">{label || 'Processing complete!'}</span>
      </div>
      <Button onClick={handleDownload} size="lg" className="w-full gap-2 cursor-pointer">
        <Download className="w-5 h-5 shrink-0" />
        <span className="min-w-0 truncate">Download {filename}</span>
        <span className="shrink-0">({sizeLabel ?? `${(blob.size / 1024).toFixed(1)} KB`})</span>
      </Button>
      <div className="mt-4 flex justify-center">
        <AdBanner slot="in-result" format="rectangle" />
      </div>
    </div>
  )
}
