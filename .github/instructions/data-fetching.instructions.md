---
applyTo: "**/*.{ts,tsx,js,jsx}"
---

# Data fetching instructions

- Fetch application data only from Server Components. Do not fetch data in Client Components, browser code, Route Handlers, or Server Actions.
- Put database read/query helper functions in the app's top-level `data/` directory. Server Components must call those helpers to obtain data.
- Helper functions in `data/` are the only app code that should wrap Drizzle ORM queries or raw SQL used for reads.
- Never import or use Drizzle, the database client, database schema objects, raw SQL, or query-builder calls directly inside Server Components.
- Keep helper functions server-only and focused on a single read or a coherent data read. Pass required identifiers and filters as arguments; do not derive request-specific data from globals inside a Server Component.
- Server Components may call multiple data helpers, await their results, and pass the returned data to presentational components. Do not pass database clients or query builders through component props.
- Do not duplicate database queries in components or create parallel fetching layers. Reuse and extend the existing helpers in `data/` instead.
- When a read has no existing helper, add the helper in `data/` before adding the read to a Server Component.

Example pattern:

```ts
// data/links.ts
import { db } from "@/db";
import { links } from "@/db/schema";

export async function getLinksForUser(userId: string) {
  return db.select().from(links).where(...);
}
```

```tsx
// app/dashboard/page.tsx
import { getLinksForUser } from "@/data/links";

export default async function DashboardPage() {
  const links = await getLinksForUser("user-id");

  return <LinkList links={links} />;
}
```
