import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    // Mock repository status response
    const mockStatus = {
      success: true,
      currentBranch: 'main',
      isRepository: true,
      files: {
        created: [],
        modified: [],
        deleted: [],
        notAdded: [],
      },
      ahead: 0,
      behind: 0,
      allBranches: ['main', 'develop', 'feature/new-feature'],
      lastCommit: {
        hash: 'abc1234',
        message: 'Initial commit',
        date: new Date().toISOString(),
      },
    }

    return NextResponse.json(mockStatus)
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Failed to fetch status: ' + error.message },
      { status: 500 }
    )
  }
}
