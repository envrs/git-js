import { NextRequest, NextResponse } from 'next/server'
import simpleGit from 'simple-git'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const repoPath = searchParams.get('path') || '/tmp/git-playground'

    const git = simpleGit(repoPath)

    try {
      const status = await git.status()
      const branches = await git.branch()

      return NextResponse.json({
        success: true,
        currentBranch: status.current || 'unknown',
        isRepository: true,
        files: {
          created: status.created || [],
          modified: status.modified || [],
          deleted: status.deleted || [],
          notAdded: status.not_added || [],
        },
        ahead: status.ahead || 0,
        behind: status.behind || 0,
        allBranches: branches.all || [],
      })
    } catch (error: any) {
      return NextResponse.json(
        {
          success: false,
          isRepository: false,
          error: error.message,
        },
        { status: 400 }
      )
    }
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Failed to fetch status: ' + error.message },
      { status: 500 }
    )
  }
}
