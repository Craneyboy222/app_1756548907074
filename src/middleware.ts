import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'
export function middleware(_req: NextRequest) {
  return NextResponse.next({
    headers: {
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'X-Content-Type-Options': 'nosniff'
    }
  })
}
export const config = { matcher: '/:path*' }