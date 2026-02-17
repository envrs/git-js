'use client'

import { useState } from 'react'
import { Play, Copy, RotateCcw } from 'lucide-react'
import { cn } from '@/lib/utils'

interface CommandFormProps {
  commandId: string
  onExecute?: (command: string) => Promise<void>
  isLoading?: boolean
}

const COMMAND_TEMPLATES: Record<string, { command: string; description: string; params: Record<string, string> }> = {
  status: {
    command: 'status',
    description: 'Show current repository status',
    params: {},
  },
  log: {
    command: 'log',
    description: 'Display commit history',
    params: { '--oneline': '', '--max-count': '10' },
  },
  branch: {
    command: 'branch',
    description: 'List branches',
    params: { '--list': '' },
  },
  add: {
    command: 'add',
    description: 'Stage files for commit',
    params: { 'files': '.' },
  },
  commit: {
    command: 'commit',
    description: 'Create a new commit',
    params: { '--message': 'Initial commit', '--allow-empty': '' },
  },
  push: {
    command: 'push',
    description: 'Push commits to remote',
    params: { 'remote': 'origin', 'branch': 'main' },
  },
  pull: {
    command: 'pull',
    description: 'Fetch and merge remote changes',
    params: { 'remote': 'origin', 'branch': 'main' },
  },
  fetch: {
    command: 'fetch',
    description: 'Download objects from remote',
    params: { 'remote': 'origin' },
  },
  reset: {
    command: 'reset',
    description: 'Reset working directory',
    params: { 'mode': 'HEAD' },
  },
}

export function CommandForm({ commandId, onExecute, isLoading }: CommandFormProps) {
  const template = COMMAND_TEMPLATES[commandId] || COMMAND_TEMPLATES.status
  const [commandInput, setCommandInput] = useState(template.command)

  const handleExecute = async () => {
    if (commandInput.trim()) {
      await onExecute?.(commandInput)
      setCommandInput('')
    }
  }

  const handleReset = () => {
    setCommandInput(template.command)
  }

  return (
    <div className="space-y-4 p-6 rounded-lg border border-border bg-card/50 backdrop-blur-sm">
      <div>
        <h3 className="font-semibold text-foreground mb-2">Execute Command</h3>
        <p className="text-sm text-muted-foreground mb-4">{template.description}</p>
      </div>

      <div className="space-y-3">
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-mono text-sm">
              git
            </div>
            <input
              type="text"
              value={commandInput}
              onChange={(e) => setCommandInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleExecute()}
              placeholder="Enter git command..."
              className={cn(
                'w-full pl-10 pr-4 py-2.5 rounded-lg border border-border bg-secondary/30 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary',
                isLoading && 'opacity-50 cursor-not-allowed'
              )}
              disabled={isLoading}
            />
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleExecute}
            disabled={isLoading || !commandInput.trim()}
            className={cn(
              'flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-all',
              isLoading || !commandInput.trim()
                ? 'bg-primary/30 text-primary/50 cursor-not-allowed'
                : 'bg-primary text-primary-foreground hover:bg-primary/90 active:scale-95'
            )}
          >
            <Play className="w-4 h-4" />
            Execute
          </button>
          <button
            onClick={handleReset}
            disabled={isLoading}
            className="px-4 py-2.5 rounded-lg border border-border hover:bg-secondary/50 transition-colors disabled:opacity-50"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {Object.entries(template.params).length > 0 && (
        <div className="pt-4 border-t border-border space-y-3">
          <p className="text-xs font-medium text-muted-foreground">Common Parameters</p>
          <div className="flex flex-wrap gap-2">
            {Object.entries(template.params).map(([key, value]) => (
              <button
                key={key}
                onClick={() => setCommandInput((prev) => `${prev} ${key}${value ? ` ${value}` : ''}`)}
                className="px-2 py-1 text-xs rounded border border-border hover:bg-secondary/50 transition-colors text-muted-foreground hover:text-foreground"
              >
                {key}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
