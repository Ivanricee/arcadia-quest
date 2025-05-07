import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'

const isPublicRoute = createRouteMatcher(['/', '/about'])
//const isTenantAdminRoute = createRouteMatcher(['/orgId/(.*)/memberships', '/orgId/(.*)/domain'])

export default clerkMiddleware(async (auth, req) => {
  console.log('Middleware executed for:', req.nextUrl.pathname)
  const { userId } = await auth()
  const isApiRoute = req.nextUrl.pathname.startsWith('/api')

  if (!userId && !isPublicRoute(req)) {
    if (isApiRoute) {
      return new Response('Unauthorized', { status: 401 })
    } else {
      return NextResponse.redirect(new URL('/', req.url))
    }
  }

  /*if (isTenantAdminRoute(req)) {
    await auth.protect((has) => {
      return has({ permission: 'org:admin:example1' }) || has({ permission: 'org:admin:example2' })
    })
  }*/
})

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
}
