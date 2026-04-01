'use client'

import { useState } from 'react'
import { Copy, CheckCircle, AlertCircle, Clock, Loader } from 'lucide-react'
import { copyToClipboard, formatDuration, formatDate } from '@/lib/utils'
import type { ExecutionResult } from '@/types/git'

interface ResultsViewerProps {
  result?: ExecutionResult
  isLoading?: boolean
}

export function ResultsViewer({ result, isLoading }: ResultsViewerProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    if (result?.output) {
      const success = await copyToClipboard(result.output)
      if (success) {
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      }
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64 rounded-lg border border-border bg-card/30 backdrop-blur-sm">
        <div className="flex flex-col items-center gap-3">
          <Loader className="w-8 h-8 text-primary animate-spin" />
          <p className="text-sm text-muted-foreground">Executing command...</p>
        </div>
      </div>
    )
  }

  if (!result) {
    return (
      <div className="flex items-center justify-center h-64 rounded-lg border border-dashed border-border bg-card/20">
        <div className="text-center">
          <p className="text-muted-foreground">Execute a command to see results</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4 rounded-lg border border-border bg-card/50 backdrop-blur-sm overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border bg-secondary/30">
        <div className="flex items-center gap-3">
          {result.success ? (
            <CheckCircle className="w-5 h-5 text-accent" />
          ) : (
            <AlertCircle className="w-5 h-5 text-destructive" />
          )}
          <div>
            <p className="text-sm font-medium text-foreground">
              {result.success ? 'Success' : 'Error'}
            </p>
            <p className="text-xs text-muted-foreground">{result.command}</p>
          </div>
        </div>
        <button
          onClick={handleCopy}
          className="p-2 hover:bg-secondary/50 rounded-lg transition-colors"
          title="Copy output"
        >
          <Copy className={`w-4 h-4 ${copied ? 'text-accent' : 'text-muted-foreground'}`} />
        </button>
      </div>

      {/* Metadata */}
      <div className="flex items-center gap-4 px-4 pt-3 text-xs text-muted-foreground">
        <div className="flex items-center gap-1">
          <Clock className="w-4 h-4" />
          <span>{formatDuration(result.duration)}</span>
        </div>
        <span>•</span>
        <span>{formatDate(new Date(result.executedAt).getTime())}</span>
      </div>

      {/* Output */}
      <div className="px-4 pb-4">
        <div className="bg-secondary/30 rounded-lg border border-border p-4 max-h-80 overflow-auto">
          <pre className="text-sm text-foreground font-mono whitespace-pre-wrap break-words">
            {result.success ? result.output : result.error}
          </pre>
        </div>
      </div>
    </div>
  )
}
