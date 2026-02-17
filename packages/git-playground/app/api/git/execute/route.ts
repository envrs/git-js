import { NextRequest, NextResponse } from 'next/server'
import simpleGit from 'simple-git'
import { execSync } from 'child_process'
import path from 'path'
import os from 'os'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { command, repoPath = '/tmp/git-playground' } = body

    if (!command) {
      return NextResponse.json(
        { error: 'Command is required' },
        { status: 400 }
      )
    }

    const startTime = Date.now()

    try {
      // Execute the git command
      const git = simpleGit(repoPath)
      const output = await (git as any)[command.split(' ')[0]]?.(...command.split(' ').slice(1))

      const duration = Date.now() - startTime

      return NextResponse.json({
        success: true,
        command,
        output: JSON.stringify(output, null, 2),
        executedAt: new Date().toISOString(),
        duration,
      })
    } catch (gitError: any) {
      const duration = Date.now() - startTime
      return NextResponse.json(
        {
          success: false,
          command,
          output: '',
          error: gitError.message || String(gitError),
          executedAt: new Date().toISOString(),
          duration,
        },
        { status: 400 }
      )
    }
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Failed to process request: ' + error.message },
      { status: 500 }
    )
  }
}
