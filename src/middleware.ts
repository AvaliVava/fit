import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

// Only protect the profile and other sensitive pages, but NOT the 'generate-program' page.
const isProtectedRoute = createRouteMatcher(["/profile", "/settings", "/progress"]); 
// You may need to add /settings and /progress if they are also protected.

export default clerkMiddleware(async (auth, req) => {
  if (isProtectedRoute(req)) await auth.protect();
});

export const config = {
  matcher: [
    // ...
    // Keep your original matcher config
  ],
};