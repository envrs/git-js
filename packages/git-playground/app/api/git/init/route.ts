import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { repoName = 'playground-repo', repoPath = '/tmp/git-playground' } = body

    // Mock repository initialization response
    const mockInit = {
      success: true,
      message: `Repository initialized at ${repoPath}`,
      repoName,
      repoPath,
      config: {
        userEmail: 'playground@git-js.com',
        userName: 'Git Playground',
      },
      timestamp: new Date().toISOString(),
    }

    return NextResponse.json(mockInit)
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Failed to initialize repository: ' + error.message },
      { status: 500 }
    )
  }
}
