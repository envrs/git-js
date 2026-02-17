import { NextRequest, NextResponse } from 'next/server'

// Mock command results for demonstration/development
const mockResults: Record<string, any> = {
  status: {
    files: [],
    ahead: 0,
    behind: 0,
    current: 'main',
    tracking: null,
    staged: [],
    renamed: [],
    created: [],
    deleted: [],
    conflicted: [],
    isClean: true,
  },
  log: {
    all: [
      {
        hash: 'abc1234',
        date: new Date().toISOString(),
        message: 'Initial commit',
        author_name: 'User',
        author_email: 'user@example.com',
      },
    ],
    total: 1,
  },
  branch: {
    all: ['main'],
    current: 'main',
    branches: {
      main: { current: true, tracking: null },
    },
  },
  add: { ok: true, message: 'Files staged successfully' },
  commit: { ok: true, message: 'Commit created' },
  push: { ok: true, message: 'Pushed to remote' },
  pull: { ok: true, message: 'Pulled from remote' },
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { command = 'status' } = body

    if (!command) {
      return NextResponse.json(
        { error: 'Command is required' },
        { status: 400 }
      )
    }

    const startTime = Date.now()
    const result = mockResults[command] || { message: `${command} executed` }
    const duration = Date.now() - startTime

    return NextResponse.json({
      success: true,
      command,
      output: JSON.stringify(result, null, 2),
      executedAt: new Date().toISOString(),
      duration,
    })
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Failed to process request: ' + error.message },
      { status: 500 }
    )
  }
}
