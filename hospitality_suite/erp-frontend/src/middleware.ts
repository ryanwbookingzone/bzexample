// ============================================================
// AUTHENTICATION DISABLED
// Uncomment the code below to re-enable authentication
// ============================================================

// import { withAuth } from 'next-auth/middleware';
// import { NextResponse } from 'next/server';

/**
 * Middleware for Protected Routes
 * ⚠️ CURRENTLY DISABLED - ALL ROUTES ARE PUBLIC
 * 
 * To re-enable authentication:
 * 1. Uncomment the code below
 * 2. Uncomment the import statements above
 * 3. Restart the dev server
 */

/*
export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const path = req.nextUrl.pathname;

    // Role-based access control (RBAC)
    const userRole = (token as any)?.role;

    // Admin-only routes
    const adminRoutes = [
      '/settings',
      '/staff',
      '/analytics/advanced',
      '/reports/financial',
    ];

    // Manager-only routes (+ Admin)
    const managerRoutes = [
      '/inventory',
      '/vendors',
      '/products',
      '/promotions',
    ];

    // Check if current path requires admin access
    if (adminRoutes.some(route => path.startsWith(route))) {
      if (userRole !== 'Administrator') {
        return NextResponse.redirect(new URL('/unauthorized', req.url));
      }
    }

    // Check if current path requires manager access
    if (managerRoutes.some(route => path.startsWith(route))) {
      if (userRole !== 'Administrator' && userRole !== 'Manager') {
        return NextResponse.redirect(new URL('/unauthorized', req.url));
      }
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
    pages: {
      signIn: '/login',
    },
  }
);
*/

/**
 * Matcher Configuration
 * ⚠️ CURRENTLY DISABLED
 */

/*
export const config = {
  matcher: [
    '/((?!api/auth|api/bookings/create-public|login|book|_next/static|_next/image|favicon.ico|images).*)',
  ],
};
*/

// No middleware - all routes are now public
export function middleware() {
  // Allow all requests through
  return;
}

export const config = {
  matcher: [],
};
