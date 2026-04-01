'use client'

import { useState } from 'react'
import { Plus, Loader } from 'lucide-react'

interface RepoInitProps {
  onInitialized?: () => void
}

export function RepoInit({ onInitialized }: RepoInitProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const handleInit = async () => {
    setIsLoading(true)
    setError(null)
    setSuccess(false)

    try {
      const response = await fetch('/api/git/init', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ repoName: 'playground-repo' }),
      })

      const data = await response.json()

      if (response.ok && data.success) {
        setSuccess(true)
        onInitialized?.()
        setTimeout(() => setSuccess(false), 3000)
      } else {
        setError(data.error || 'Failed to initialize repository')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-3 p-4 rounded-lg border border-border bg-card/30">
      <div>
        <h3 className="font-semibold text-foreground mb-1">Initialize Repository</h3>
        <p className="text-xs text-muted-foreground">Create a new Git repository for testing</p>
      </div>

      {error && (
        <div className="text-xs text-destructive bg-destructive/10 border border-destructive/30 p-2 rounded">
          {error}
        </div>
      )}

      {success && (
        <div className="text-xs text-accent bg-accent/10 border border-accent/30 p-2 rounded">
          Repository initialized successfully!
        </div>
      )}

      <button
        onClick={handleInit}
        disabled={isLoading}
        className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-50 font-medium text-sm"
      >
        {isLoading ? (
          <>
            <Loader className="w-4 h-4 animate-spin" />
            Initializing...
          </>
        ) : (
          <>
            <Plus className="w-4 h-4" />
            Initialize Repo
          </>
        )}
      </button>
    </div>
  )
}
