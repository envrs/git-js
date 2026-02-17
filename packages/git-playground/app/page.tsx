'use client'

import { useState, useCallback } from 'react'
import { Header } from '@/components/layout/header'
import { Sidebar } from '@/components/layout/sidebar'
import { CommandForm } from '@/components/git/command-form'
import { ResultsViewer } from '@/components/git/results-viewer'
import { RepoStatus } from '@/components/git/repo-status'
import { RepoInit } from '@/components/git/repo-init'
import type { ExecutionResult } from '@/types/git'

export default function Home() {
  const [selectedCommand, setSelectedCommand] = useState('status')
  const [result, setResult] = useState<ExecutionResult | undefined>()
  const [isLoading, setIsLoading] = useState(false)
  const [history, setHistory] = useState<ExecutionResult[]>([])
  const [repoInitialized, setRepoInitialized] = useState(false)

  const handleExecuteCommand = useCallback(async (command: string) => {
    setIsLoading(true)
    setResult(undefined)

    try {
      const response = await fetch('/api/git/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ command }),
      })

      const data = await response.json()

      if (response.ok) {
        setResult({
          success: data.success,
          command: data.command,
          output: data.output,
          executedAt: data.executedAt,
          duration: data.duration,
        })
        setHistory((prev) => [
          {
            success: data.success,
            command: data.command,
            output: data.output,
            executedAt: data.executedAt,
            duration: data.duration,
          },
          ...prev,
        ])
      } else {
        setResult({
          success: false,
          command,
          output: '',
          error: data.error || 'Command execution failed',
          executedAt: new Date().toISOString(),
          duration: 0,
        })
      }
    } catch (error) {
      setResult({
        success: false,
        command,
        output: '',
        error: error instanceof Error ? error.message : 'Unknown error',
        executedAt: new Date().toISOString(),
        duration: 0,
      })
    } finally {
      setIsLoading(false)
    }
  }, [])

  return (
    <div className="h-screen bg-background flex flex-col overflow-hidden">
      <Header />
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <Sidebar onSelectCommand={setSelectedCommand} selectedCommand={selectedCommand} />

        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          <div className="container max-w-4xl py-8 px-6 space-y-6">
            {/* Repository Setup */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <RepoInit onInitialized={() => setRepoInitialized(true)} />
              <RepoStatus />
            </div>

            {/* Command Form */}
            <CommandForm
              commandId={selectedCommand}
              onExecute={handleExecuteCommand}
              isLoading={isLoading}
            />

            {/* Results */}
            <div className="space-y-3">
              <h2 className="text-lg font-semibold text-foreground">Output</h2>
              <ResultsViewer result={result} isLoading={isLoading} />
            </div>

            {/* History */}
            {history.length > 0 && (
              <div className="space-y-3">
                <h2 className="text-lg font-semibold text-foreground">History</h2>
                <div className="space-y-2">
                  {history.slice(0, 5).map((item, index) => (
                    <div
                      key={index}
                      className="p-3 rounded-lg border border-border bg-card/30 hover:bg-card/50 transition-colors cursor-pointer text-sm"
                      onClick={() => setResult(item)}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-foreground font-mono">{item.command}</span>
                        <span className="text-xs text-muted-foreground">
                          {item.success ? 'Success' : 'Error'} • {item.duration}ms
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
