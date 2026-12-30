---
applyTo: "**/*.{ts,tsx,js,jsx}"
---

# Data mutation instructions

- Create, update, and delete application data only through Server Actions. Do not mutate data directly from Client Components, browser code, Route Handlers, or Server Components.
- Give every Server Action a concrete, explicit TypeScript argument type or interface. Keep the action signature end-to-end type-safe.
- Do not use `FormData` as a Server Action argument type. Accept typed values such as strings, numbers, booleans, arrays, objects, and discriminated unions instead.
- Call Server Actions from Client Components. Keep mutation-triggering UI and calls to Server Actions in Client Components.
- Server Actions must call helper functions that live in the app's top-level `data/` directory. These helpers perform the database mutation and may wrap Drizzle ORM queries.
- Server Actions must not import or use Drizzle, the database client, database schema objects, query builders, or raw SQL directly.
- Helpers in `data/` must not contain raw SQL for mutations. Keep mutation helpers focused on one operation or one coherent transactional operation.
- Pass only typed, validated mutation inputs to helpers. Server Actions remain responsible for authorization and input validation before invoking a helper.
- Do not duplicate mutation queries in Server Actions or components. Reuse and extend existing mutation helpers in `data/`.
- When a mutation has no existing helper, add the helper in `data/` before implementing the Server Action.

Example pattern:

```ts
// data/links.ts
import { db } from "@/db";
import { links } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function deleteLink(input: { id: string; userId: string }) {
  return db.delete(links).where(eq(links.id, input.id));
}
```

```ts
"use server";

import { deleteLink } from "@/data/links";

type DeleteLinkInput = {
  id: string;
  userId: string;
};

export async function deleteLinkAction(input: DeleteLinkInput) {
  // Validate input and authorize the user before calling the helper.
  return deleteLink(input);
}
```

```tsx
"use client";

import { deleteLinkAction } from "@/actions/links";

export function DeleteLinkButton({ id, userId }: { id: string; userId: string }) {
  return (
    <button onClick={() => void deleteLinkAction({ id, userId })}>
      Delete
    </button>
  );
}
```
