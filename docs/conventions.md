## Import alias

Prefer the @ alias for imports

## Component Structure

Prefer thin, declarative components and pages.

Keep files focused on composition and wiring — never leave markup or functions inline.

components/ contains only .tsx UI files.

## Server vs Client Components

Prefer Server Components by default.
Only mark a component "use client" when it truly needs client-side features (hooks, event handlers, browser APIs).
