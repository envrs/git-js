'use client'

import { useEffect, useState } from 'react'
import { RefreshCw, AlertCircle, CheckCircle } from 'lucide-react'
import type { RepositoryStatus } from '@/types/git'

interface RepoStatusProps {
  repoPath?: string
}

export function RepoStatus({ repoPath = '/tmp/git-playground' }: RepoStatusProps) {
  const [status, setStatus] = useState<RepositoryStatus | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchStatus = async () => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch(`/api/git/status?path=${encodeURIComponent(repoPath)}`)
      const data = await response.json()

      if (response.ok && data.success) {
        setStatus(data as RepositoryStatus)
      } else {
        setError(data.error || 'Failed to fetch repository status')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchStatus()
  }, [])

  if (error && !status) {
    return (
      <div className="p-4 rounded-lg border border-destructive/30 bg-destructive/10">
        <div className="flex items-center gap-2 text-destructive">
          <AlertCircle className="w-4 h-4" />
          <p className="text-sm font-medium">{error}</p>
        </div>
      </div>
    )
  }

  if (!status) {
    return (
      <div className="p-4 rounded-lg border border-border bg-card/30 animate-pulse">
        <div className="h-4 bg-muted rounded w-1/2" />
      </div>
    )
  }

  return (
    <div className="space-y-4 p-4 rounded-lg border border-border bg-card/30">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-accent" />
          <span className="text-sm font-medium text-foreground">Repository Status</span>
        </div>
        <button
          onClick={fetchStatus}
          disabled={isLoading}
          className="p-1.5 hover:bg-secondary/50 rounded transition-colors disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 text-sm">
        <div className="p-2 rounded bg-secondary/20 border border-border">
          <p className="text-xs text-muted-foreground mb-1">Current Branch</p>
          <p className="font-mono text-foreground">{status.currentBranch}</p>
        </div>
        <div className="p-2 rounded bg-secondary/20 border border-border">
          <p className="text-xs text-muted-foreground mb-1">Sync Status</p>
          <p className="font-mono text-foreground">
            ↓{status.behind} ↑{status.ahead}
          </p>
        </div>
      </div>

      {status.files && (
        <div className="pt-3 border-t border-border space-y-2 text-xs">
          {status.files.modified.length > 0 && (
            <div>
              <p className="text-muted-foreground mb-1">Modified: {status.files.modified.length}</p>
              <div className="text-muted-foreground pl-2">{status.files.modified.join(', ')}</div>
            </div>
          )}
          {status.files.created.length > 0 && (
            <div>
              <p className="text-accent mb-1">Created: {status.files.created.length}</p>
              <div className="text-muted-foreground pl-2">{status.files.created.join(', ')}</div>
            </div>
          )}
          {status.files.deleted.length > 0 && (
            <div>
              <p className="text-destructive mb-1">Deleted: {status.files.deleted.length}</p>
              <div className="text-muted-foreground pl-2">{status.files.deleted.join(', ')}</div>
            </div>
          )}
          {status.files.notAdded.length > 0 && (
            <div>
              <p className="text-muted-foreground mb-1">Untracked: {status.files.notAdded.length}</p>
              <div className="text-muted-foreground pl-2">{status.files.notAdded.join(', ')}</div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
