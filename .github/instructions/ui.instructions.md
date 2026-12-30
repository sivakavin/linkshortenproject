---
applyTo: "**/*.{ts,tsx,js,jsx,css}"
---

# UI implementation instructions

Use the project's installed shadcn/ui setup and consult the `shadcn` skill for current component APIs, CLI usage, and project conventions before implementing or changing UI.

## Required approach

- Build all UI with shadcn/ui components. Prefer installed components and the shadcn registry over hand-written UI.
- Do not create custom components unless they are absolutely necessary. Before creating any component, check whether an existing shadcn component, composition, or registry block covers the need.
- Use the shadcn CLI and the project's package manager to inspect and add components. Do not manually copy component source or guess registry APIs.
- Reuse the project's aliases, styling tokens, icon library, primitive base, and component paths reported by `npx shadcn@latest info`.
- Compose shadcn components instead of recreating their behavior or markup.

## Component selection and implementation

- Use shadcn components for buttons, inputs, forms, cards, tables, navigation, overlays, menus, feedback, tabs, badges, alerts, empty states, loading states, separators, and other UI patterns.
- Use semantic shadcn variants and Tailwind semantic tokens. Do not introduce raw color classes or ad hoc component-specific styling when existing variants and tokens apply.
- Use `Button`, `FieldGroup`, `Field`, and the appropriate input components for forms. Use `FieldSet` and `FieldLegend` to group related controls.
- Use `ToggleGroup` for small option sets instead of custom buttons with manual active-state logic.
- Use `Alert`, `Empty`, `Skeleton`, `Spinner`, `Badge`, `Separator`, and the appropriate toast API for their standard UI patterns.
- Preserve required accessibility structure, including dialog titles, avatar fallbacks, labels, field descriptions, invalid states, and keyboard behavior.
- Use `gap-*` for spacing and `size-*` for equal dimensions. Do not add custom manual dark-mode overrides or manual overlay z-index values.

## Customization

- Custom UI is permitted only when a documented user requirement cannot reasonably be met by shadcn components or composition.
- Keep custom code as small as possible and compose it from shadcn primitives. Do not create a parallel design-system or custom replacement for an existing shadcn component.
- If custom styling is required, use the project's shadcn CSS variables and existing theme rather than one-off raw values.
- Document the specific reason a custom component was necessary in a short code comment or pull request description.

## Validation

- Check current shadcn documentation/examples for every component added or changed.
- Inspect newly added or updated components for missing imports, sub-components, incorrect primitive APIs, and violations of the shadcn composition rules.
- Run the project's focused lint/type/build checks after UI changes and verify responsive behavior and keyboard accessibility when practical.
