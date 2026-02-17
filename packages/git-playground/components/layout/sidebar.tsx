'use client'

import { useState } from 'react'
import { ChevronDown, Code2, Database, GitBranch, GitCommit, GitPush, RefreshCw, Terminal } from 'lucide-react'
import { cn } from '@/lib/utils'

const COMMAND_GROUPS = [
  {
    label: 'Basic',
    icon: Terminal,
    commands: [
      { id: 'status', name: 'Status', icon: GitBranch },
      { id: 'log', name: 'Log', icon: GitCommit },
      { id: 'branch', name: 'Branches', icon: GitBranch },
    ],
  },
  {
    label: 'Staging',
    icon: Database,
    commands: [
      { id: 'add', name: 'Add Files', icon: Code2 },
      { id: 'commit', name: 'Commit', icon: GitCommit },
      { id: 'reset', name: 'Reset', icon: RefreshCw },
    ],
  },
  {
    label: 'Remote',
    icon: GitPush,
    commands: [
      { id: 'push', name: 'Push', icon: GitPush },
      { id: 'pull', name: 'Pull', icon: GitPush },
      { id: 'fetch', name: 'Fetch', icon: GitPush },
    ],
  },
]

interface SidebarProps {
  onSelectCommand?: (commandId: string) => void
  selectedCommand?: string
}

export function Sidebar({ onSelectCommand, selectedCommand }: SidebarProps) {
  const [expandedGroups, setExpandedGroups] = useState<string[]>(['Basic'])

  const toggleGroup = (label: string) => {
    setExpandedGroups((prev) =>
      prev.includes(label) ? prev.filter((g) => g !== label) : [...prev, label]
    )
  }

  return (
    <aside className="w-64 border-r border-border bg-card/30 overflow-y-auto h-full flex flex-col">
      <div className="flex-1 p-4 space-y-4">
        {COMMAND_GROUPS.map((group) => (
          <div key={group.label} className="space-y-2">
            <button
              onClick={() => toggleGroup(group.label)}
              className="flex items-center justify-between w-full px-3 py-2 rounded-lg hover:bg-secondary/50 transition-colors text-foreground font-medium text-sm"
            >
              <div className="flex items-center gap-2">
                <group.icon className="w-4 h-4 text-muted-foreground" />
                {group.label}
              </div>
              <ChevronDown
                className={cn(
                  'w-4 h-4 transition-transform',
                  expandedGroups.includes(group.label) ? '' : '-rotate-90'
                )}
              />
            </button>

            {expandedGroups.includes(group.label) && (
              <div className="space-y-1 pl-2">
                {group.commands.map((cmd) => (
                  <button
                    key={cmd.id}
                    onClick={() => onSelectCommand?.(cmd.id)}
                    className={cn(
                      'flex items-center gap-2 w-full px-3 py-2 rounded-md transition-colors text-sm',
                      selectedCommand === cmd.id
                        ? 'bg-primary/20 text-primary border border-primary/30'
                        : 'text-muted-foreground hover:text-foreground hover:bg-secondary/30'
                    )}
                  >
                    <cmd.icon className="w-4 h-4" />
                    {cmd.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="p-4 border-t border-border">
        <div className="p-3 rounded-lg bg-secondary/30 border border-border">
          <p className="text-xs font-medium text-secondary-foreground mb-2">Repository</p>
          <p className="text-xs text-muted-foreground font-mono">/tmp/git-playground</p>
        </div>
      </div>
    </aside>
  )
}
