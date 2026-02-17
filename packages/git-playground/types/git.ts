export interface GitCommand {
  id: string
  name: string
  description: string
  params: GitParam[]
}

export interface GitParam {
  key: string
  label: string
  type: 'text' | 'select' | 'checkbox' | 'number'
  required: boolean
  defaultValue?: string | boolean | number
  options?: string[]
  placeholder?: string
}

export interface ExecutionResult {
  success: boolean
  command: string
  output: string
  error?: string
  executedAt: string
  duration: number
}

export interface Repository {
  id: string
  name: string
  path: string
  status?: string
}

export interface RepositoryStatus {
  currentBranch: string
  isRepository: boolean
  files?: {
    created: string[]
    modified: string[]
    deleted: string[]
    notAdded: string[]
  }
  ahead: number
  behind: number
}

export interface CommandHistory {
  id: string
  command: string
  result: ExecutionResult
  timestamp: number
}
