# Copilot Instructions for Portfolio Codebase

## 🎯 Project Overview

A **Next.js 15 TypeScript portfolio website** featuring server-side rendering, MDX-based content management (Velite), internationalization (i18n), and atomic design component architecture. The codebase prioritizes performance, type safety, accessibility (WCAG 2.1 AA), and developer experience.

**Key Stack:** Next.js 15, React 19, TypeScript, Tailwind CSS, Velite, next-intl, SWR, Playwright, Vitest

---

## 📁 Architecture Essentials

### Component Hierarchy (Atomic Design)

Components follow atomic design in `src/components/`:

- **Atoms** (`atoms/`): Base primitives—Button, Link, Input, Image, MDX components
- **Molecules** (`molecules/`): Combinations of atoms—CommandMenu, GridPattern, Cards
- **Organisms** (`organisms/`): Complex layouts—Header, Footer, CommandMenu

**Pattern:** Use `index.ts` barrel exports; prefer composition over inheritance; export components as named exports.

```typescript
// Example: src/components/atoms/button.tsx
// Use tailwind-variants for styled variants
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(...)
```

### Content Management with Velite

MDX files in `src/contents/{articles,projects}/` are **type-safe** during build time:

- `velite.config.ts` defines collections and schema
- Processed via `~/.velite` (generated index with all content)
- Import pattern: `import { articles, projects } from 'contents'`
- Auto-filters drafts in production, hidden projects; sorts by date
- Access content with `articles`, `projects` arrays—no runtime queries needed

### Module-Based Features (`src/modules/`)

Each feature (articles, projects, categories, tags) has its own module encapsulating logic, but **components live in** `src/components/` following atomic design. Modules contain:

- Business logic, data transformation, filtering
- Example: `src/modules/articles/` handles article queries, pagination, category/tag logic

### Next.js App Router Structure

```
src/app/
├── layout.tsx (root with fonts, providers, metadata)
├── provider.tsx (client-side: themes, tooltips, SWR, analytics)
├── (pages)/ (main website routes)
└── (routes)/ (API routes, feeds, special routes)
```

**Key pattern:** Layout-level providers enable theme switching and persistent state across pages.

### Internationalization (next-intl)

- **Locales:** English, German, French in `src/locales/`
- **Middleware:** `src/middleware.ts` routes by language prefix
- **Global types:** `Locale = 'en' | 'de' | 'fr'` in `global.d.ts`
- **Usage:** `const t = await getTranslations('scope')` (Server) or `useTranslations()` (Client)
- **Translation keys organized by feature**—avoid flat structures

---

## 🛠 Developer Workflows

### Build & Development

```bash
# Dev: starts Next.js + Velite watcher
pnpm dev

# Build with Velite preprocessing + Turbopack
pnpm build

# Type checking
pnpm typecheck

# Linting with strict rules (ESLint + Prettier)
pnpm lint
pnpm lint:fix

# Velite content generation
pnpm velite:dev
pnpm velite:build
```

**Note:** `next.config.mjs` auto-triggers Velite build on dev/build start—no manual step needed.

### Testing

```bash
# Unit tests (Vitest, jsdom environment)
pnpm test
pnpm test:coverage

# E2E tests (Playwright)
pnpm test:e2e
pnpm test:e2e:ui (interactive UI)
pnpm test:e2e:report (view results)
```

**Test patterns:** Place `.test.ts(x)` files alongside source; use `render()` + `screen.getBy*` for components; mock external APIs (Spotify, GitHub).

### Cleanup & Reset

```bash
# Remove build artifacts
pnpm clean

# Full reset including node_modules
pnpm clean:all
```

---

## 🎨 Code Conventions

### Class Name Merging

**Always use `cx()` utility** to merge Tailwind classes with vendor-specific or conditional classes:

```typescript
// Good: cx merges and deduplicates intelligently
const containerClass = cx('bg-white dark:bg-zinc-900', { 'opacity-50': disabled })

// Bad: raw clsx without tailwind-merge
const containerClass = clsx('bg-white dark:bg-zinc-900', { 'opacity-50': disabled })
```

Located in `src/utils/cx.ts`—wraps `clsx` + `tailwind-merge`.

### TypeScript Strictness

- **Strict mode enabled:** `noImplicitAny`, `noUncheckedIndexedAccess`, `noImplicitReturns`
- **Prefer `type` over `interface`** (ESLint rule enforced)
- **Global types in `global.d.ts`:** `NextPageProps<P>`, `NextLayoutProps`, `Locale`, `IntlMessages`
- **Path alias:** `~/` resolves to `src/`
- **Unused variables rule:** prefix with `_` if intentional (e.g., `const _unused = value`)

### Naming Conventions (ESLint enforced)

- **Components:** PascalCase (`Button.tsx`)
- **Files:** kebab-case (`use-click-outside.ts`)
- **Context components:** PascalCase with "Context" suffix
- **Test files:** colocate with source as `*.test.ts(x)`

### Import Organization

ESLint + `simple-import-sort` enforces:

1. External imports (node, npm packages)
2. Relative imports (`../`, `./`)
3. Alias imports (`~/`)

```typescript
import { useState } from 'react'

import { Button } from '@radix-ui/react-slot'

import { Header } from '~/components/organisms'
```

---

## 🔐 Security & Performance

### Security Headers (Middleware)

`src/middleware.ts` applies strict CSP, CORS, and frame policies. **Always review middleware changes** for security implications:

- `Strict-Transport-Security` with preload
- `X-Frame-Options: SAMEORIGIN`
- `Permissions-Policy` restricts camera, microphone, geolocation

### ESLint Security Plugins

Active plugins: `eslint-plugin-security`, `eslint-plugin-no-secrets`, `eslint-plugin-sonarjs`

- Flags hardcoded secrets, unsafe regex, SQL injection patterns
- **Check warnings in CI/CD**—failures block merges

### Next.js Experimental Features

- **React Compiler:** Enabled (auto-memoization)
- **View Transitions:** Enabled (smooth page transitions)
- **Server Minification:** Disabled in dev for debuggability

---

## 📊 Data Flow & Patterns

### Static Content (Build-Time)

1. **Source:** MDX files in `src/contents/{articles,projects}/`
2. **Build:** Velite processes → type-safe collections
3. **Import:** `import { articles } from 'contents'`
4. **Usage:** Filter/sort in modules, pass to components

**No dynamic fetching**—all content available at build time for static export.

### Dynamic Data (Client-Side)

- **SWR for API calls:** `const { data, error } = useSWR('/api/...', fetcher)`
- **Spotify & GitHub APIs:** External integrations via `src/libs/`
- **Analytics:** Vercel Analytics + Umami for tracking

### Providers Pattern

`src/app/provider.tsx` wraps all pages with:

- Theme provider (next-themes for dark mode)
- Tooltip provider (Radix UI context)
- SWR config provider
- Analytics scanner

**All client-only concerns centralized here.**

---

## 🧪 Testing Best Practices

### Unit Tests (Vitest)

- Use `render()` from React Testing Library
- Query by accessible roles: `screen.getByRole('button', { name: /text/i })`
- Mock external modules (`vitest.mock()`)
- Test user behavior, not implementation

### E2E Tests (Playwright)

- Located in `tests/e2e/` and `tests/pages/`
- Run against production build: `pnpm build && pnpm test:e2e`
- Use `expect()` for assertions, `page.goto()` for navigation
- Accessibility checks with `@axe-core/playwright` plugin

### Coverage Requirements

Vitest generates HTML reports in `coverage/`—review before merging.

---

## 🚀 Quick Patterns & Examples

### Creating a New Atom Component

```typescript
// src/components/atoms/badge.tsx
import { cx } from '~/utils/cx'

export type BadgeProps = {
  variant?: 'primary' | 'secondary'
  children: ReactNode
}

export const Badge = ({ variant = 'primary', children }: BadgeProps) => (
  <span className={cx('inline-block px-2 py-1 rounded', {
    'bg-blue-500 text-white': variant === 'primary',
    'bg-gray-200 text-gray-800': variant === 'secondary'
  })}>
    {children}
  </span>
)
```

### Querying Content

```typescript
// src/modules/articles/queries.ts
import { articles } from 'contents'

export function getArticlesByCategory(category: string) {
  return articles.filter((a) => a.category === category).sort((a, b) =>
    new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  )
}
```

### Using Translations

```typescript
// Server Component
const t = await getTranslations('articles')
return <h1>{t('title')}</h1>

// Client Component
const t = useTranslations('articles')
return <h1>{t('title')}</h1>
```

---

## 📋 Pre-Commit Hooks

- **Husky** + **lint-staged** runs:
  - `eslint` on staged files
  - `prettier` formatting
  - **Commit messages** validated by commitlint (Conventional Commits)

**Format:** `type(scope): subject` → `feat(components): add new button variant`

---

## ⚠️ Common Pitfalls

1. **Forgetting `cx()` for class merging** → Tailwind conflicts and specificity issues
2. **Hardcoding locale names** → Use `Locale` type or constants
3. **Testing implementation vs. behavior** → Query by roles, not by CSS classes
4. **Skipping type annotations** → Strict mode catches undefined early
5. **Using `interface` over `type`** → ESLint enforces `type` for consistency
6. **Mutating component props** → Treat as immutable
7. **Client component in RootLayout** → Keep RootLayout and main Providers as Server Components, only wrap with client Provider

---

## 🔗 Key File References

- **Config:** `tsconfig.json`, `next.config.mjs`, `velite.config.ts`, `eslint.config.mjs`
- **Types:** `global.d.ts`, `src/types/`, `src/locales/`
- **Utils:** `src/utils/cx.ts`, `src/utils/date.ts`, `src/utils/string.ts`
- **Styling:** `src/styles/tailwind.css`, Tailwind config in `package.json`
- **Tests:** `vitest.config.ts`, `playwright.config.ts`

---

**Last Updated:** October 2025 | **Node:** ≥22.x | **pnpm:** ≥10.x
