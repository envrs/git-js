import { type ClassValue, clsx } from 'clsx'

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}

export function formatDuration(ms: number): string {
  if (ms < 1000) return `${Math.round(ms)}ms`
  return `${(ms / 1000).toFixed(2)}s`
}

export function formatDate(timestamp: number): string {
  return new Date(timestamp).toLocaleString()
}

export function copyToClipboard(text: string): Promise<boolean> {
  return navigator.clipboard.writeText(text).then(() => true).catch(() => false)
}

export function parseGitError(error: string): string {
  if (error.includes('fatal:')) {
    return error.split('fatal:')[1].trim()
  }
  return error
}

export function highlightCode(code: string): string {
  // Basic syntax highlighting for git commands
  return code.replace(/^(git\s+\w+)/gm, '<span class="text-accent">$1</span>')
}

export const COMMON_GIT_COMMANDS = {
  status: {
    name: 'git status',
    description: 'Show working tree status',
  },
  log: {
    name: 'git log',
    description: 'Show commit logs',
  },
  branch: {
    name: 'git branch',
    description: 'List or create branches',
  },
  add: {
    name: 'git add',
    description: 'Stage files for commit',
  },
  commit: {
    name: 'git commit',
    description: 'Record changes in repository',
  },
  push: {
    name: 'git push',
    description: 'Update remote refs',
  },
  pull: {
    name: 'git pull',
    description: 'Fetch and integrate remote changes',
  },
}
