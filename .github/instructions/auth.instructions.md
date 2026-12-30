---
applyTo: "**/*.{ts,tsx,js,jsx}"
---

# Authentication instructions

- All authentication and authorization in this app must be implemented with Clerk. Use Clerk as the only source of truth for sign-in, sign-up, sessions, user identity, organization membership, roles, permissions, and protected resources.
- Do not implement or introduce another authentication system, custom session handling, password storage, manual auth cookies, custom JWT verification, or hand-written login/sign-up flows.
- Before generating or changing Clerk-related code, load and follow the `clerk-nextjs-patterns` skill. Re-check that skill whenever Clerk APIs or patterns are involved.
- Use the installed `@clerk/nextjs` and `@clerk/nextjs/server` APIs. Keep Clerk provider, middleware, components, hooks, and server auth checks aligned with the installed Clerk version.
- In server code, await `auth()` from `@clerk/nextjs/server` and use Clerk's returned auth state. In client code, use Clerk hooks or components. Do not mix server auth imports with client components.
- Keep `clerkMiddleware()` bare in the proxy/middleware entry point. Protect individual pages, Route Handlers, Server Actions, and other resources with Clerk's auth checks such as `auth.protect()` rather than relying on middleware alone.
- Prefer Clerk prebuilt components and Clerk's `Show`/signed-in or signed-out patterns for authentication UI. Do not create parallel auth UI or custom auth state management.
- Never weaken, bypass, or duplicate Clerk checks to make a route or mutation easier to implement. If an auth requirement is unclear, stop and confirm it before implementing.
