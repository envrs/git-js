import { NextRequest, NextResponse } from 'next/server'
import simpleGit from 'simple-git'
import { mkdirSync } from 'fs'
import path from 'path'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { repoName = 'playground-repo', repoPath = '/tmp/git-playground' } = body

    try {
      // Create directory if it doesn't exist
      mkdirSync(repoPath, { recursive: true })

      const git = simpleGit(repoPath)

      // Initialize repository
      await git.init()

      // Set initial config
      await git.addConfig('user.email', 'playground@git-js.com')
      await git.addConfig('user.name', 'Git Playground')

      return NextResponse.json({
        success: true,
        message: `Repository initialized at ${repoPath}`,
        repoName,
        repoPath,
      })
    } catch (error: any) {
      return NextResponse.json(
        {
          success: false,
          error: error.message,
        },
        { status: 400 }
      )
    }
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Failed to initialize repository: ' + error.message },
      { status: 500 }
    )
  }
}
