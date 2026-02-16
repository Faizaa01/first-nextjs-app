import { NextResponse } from 'next/server'
 
// This function can be marked `async` if using `await` inside
export function middleware(request) {
  return NextResponse.redirect(new URL('/', request.url)) 
//   return NextResponse.rewrite(new URL('/', request.url))
}
 
 
export const config = {
//   matcher: '/about/:path*', // Redirect to home page if try to access /about page
  matcher: '/about0/:path*',
}