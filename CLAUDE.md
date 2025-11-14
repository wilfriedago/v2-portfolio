# CLAUDE.md - AI Assistant Development Guide

This document provides comprehensive guidance for AI assistants working on this Next.js portfolio website. It covers the codebase structure, development workflows, conventions, and best practices to follow.

## Project Overview

This is a modern personal portfolio website built with Next.js 15, TypeScript, and Tailwind CSS. It features:

- **Framework**: Next.js 15.3.1 with App Router
- **Language**: TypeScript 5.8+ with strict mode enabled
- **Runtime**: Node.js 22.x
- **Package Manager**: pnpm 10.10.0+
- **Styling**: Tailwind CSS 4.x with tailwind-variants
- **Content Management**: Velite for MDX processing
- **Internationalization**: next-intl (supports en, fr, de)
- **Testing**: Vitest for unit tests, Playwright for E2E
- **State Management**: React Context and SWR for data fetching
- **Animation**: Motion library (v12+)
- **Icons**: Lucide React

## Project Structure

```
portfolio/
├── .github/                # GitHub Actions workflows and templates
├── .husky/                 # Git hooks (pre-commit, commit-msg, pre-push, post-merge)
├── docs/                   # Developer guides
│   ├── pages/             # Page creation guides
│   └── components/        # Component creation guides
├── public/                 # Static assets (images, PDFs, etc.)
├── src/
│   ├── app/               # Next.js App Router
│   │   ├── (pages)/      # Main website pages with shared layout
│   │   ├── (routes)/     # API routes and special routes
│   │   ├── layout.tsx    # Root layout
│   │   ├── providers.tsx # Client-side providers
│   │   ├── fonts.ts      # Font configuration
│   │   ├── manifest.ts   # PWA manifest
│   │   ├── robots.ts     # Robots.txt generator
│   │   └── sitemap.ts    # Sitemap generator
│   ├── components/        # UI components (Atomic Design)
│   │   ├── atoms/        # Basic building blocks (buttons, inputs, links)
│   │   ├── molecules/    # Simple combinations of atoms
│   │   └── organisms/    # Complex UI sections
│   ├── modules/           # Feature-based modules
│   │   ├── articles/     # Article/blog functionality
│   │   ├── projects/     # Projects functionality
│   │   ├── tags/         # Tag management
│   │   └── categories/   # Category management
│   ├── configs/           # Configuration files
│   ├── constants/         # Constants and enums
│   ├── contents/          # MDX content files
│   │   ├── articles/     # Blog posts
│   │   └── projects/     # Project descriptions
│   ├── hooks/             # Custom React hooks
│   ├── libs/              # External library configurations
│   ├── locales/           # i18n translation files (en.json, fr.json, de.json)
│   ├── providers/         # React Context providers
│   ├── stores/            # State management stores
│   ├── styles/            # Global styles
│   ├── types/             # TypeScript type definitions
│   ├── utils/             # Utility functions
│   └── middleware.ts      # Next.js middleware
├── tests/                 # Test files
├── .velite/               # Generated content (gitignored)
└── [config files]         # Various configuration files
```

## Architectural Patterns

### 1. Atomic Design Methodology

Components are organized using Atomic Design principles:

- **Atoms** (`src/components/atoms/`): Fundamental UI elements that cannot be broken down further
  - Examples: Button, Input, Link, Image, Icons
  - Should be highly reusable and accept variants via props
  - Use `tailwind-variants` for styling variants

- **Molecules** (`src/components/molecules/`): Simple combinations of atoms with specific functionality
  - Examples: Form fields, Cards, Menu items
  - Combine multiple atoms to create more complex components

- **Organisms** (`src/components/organisms/`): Complex UI sections composed of molecules and atoms
  - Examples: Header, Footer, Navigation, Article list
  - Form distinct sections of the interface

### 2. Feature-Based Modules

The `src/modules/` directory contains feature-based modules where each module encapsulates:
- Related components specific to that feature
- Custom hooks for that feature
- Types and utilities
- This promotes separation of concerns and maintainability

### 3. Server Components First

- Use Server Components by default for better performance
- Only use Client Components when needed (interactivity, hooks, browser APIs)
- Mark Client Components with `'use client'` directive at the top of the file

## Development Conventions

### File Naming

- **Components**: kebab-case (e.g., `button.tsx`, `article-card.tsx`)
- **Pages**: `page.tsx` in appropriate directory
- **Layouts**: `layout.tsx`
- **Loading states**: `loading.tsx`
- **Error boundaries**: `error.tsx`
- **Not found pages**: `not-found.tsx`
- **Constants**: UPPER_SNAKE_CASE exported as const
- **Types**: PascalCase (e.g., `ButtonProps`, `Article`)

### Code Style

#### TypeScript

- **Strict mode enabled**: All TypeScript strict flags are on
- **Type definitions**: Use `type` instead of `interface` (enforced by ESLint)
- **No implicit any**: All variables must have explicit types
- **Null checks**: `strictNullChecks` enabled, use optional chaining
- **Path aliases**: Use `~/` for imports from `src/` directory
- **Content imports**: Use `contents` alias for Velite-generated content

Example:
```typescript
import { Button } from '~/components/atoms'
import { allArticles } from 'contents'

type UserProps = {
  name: string
  email: string
  age?: number
}
```

#### Component Structure

Follow this pattern for all components:

```typescript
import { tv, type VariantProps } from 'tailwind-variants'

import { cx } from '~/utils/cx'

// 1. Define variants (if needed)
const componentVariants = tv({
  base: 'base-classes',
  variants: {
    size: {
      sm: 'small-classes',
      md: 'medium-classes',
      lg: 'large-classes'
    }
  },
  defaultVariants: {
    size: 'md'
  }
})

// 2. Define props type
export type ComponentNameProps = {
  customProp?: string
} & React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof componentVariants>

// 3. Component definition
export function ComponentName({
  className,
  size,
  customProp,
  ...props
}: ComponentNameProps) {
  return (
    <div className={cx(componentVariants({ size, className }))} {...props}>
      {/* Component content */}
    </div>
  )
}

// 4. Display name
ComponentName.displayName = 'ComponentName'
```

#### Styling

- **Utility-first**: Use Tailwind CSS utility classes
- **Class merging**: Always use `cx()` from `~/utils/cx` to merge classes (combines clsx + tailwind-merge)
- **Variants**: Use `tailwind-variants` for component variants
- **Custom plugins**: tailwindcss-animate, tailwindcss-hocus
- **Responsive**: Mobile-first approach
- **Dark mode**: Support both light and dark themes

Example:
```typescript
import { cx } from '~/utils/cx'

<div className={cx(
  'base-classes',
  variant === 'primary' && 'primary-classes',
  className
)} />
```

### Git Workflow

#### Branch Protection

Protected branches (cannot commit directly):
- `main`, `master`
- `develop`, `dev`
- `staging`, `test`, `testing`
- `release`, `production`, `prod`

Always create a feature branch for changes.

#### Commit Message Convention

Uses **Conventional Commits** enforced by commitlint:

Format: `type(scope): subject`

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, no logic change)
- `refactor`: Code refactoring
- `perf`: Performance improvements
- `test`: Adding or updating tests
- `build`: Build system or dependencies
- `ci`: CI/CD configuration
- `chore`: Other changes (maintenance)
- `revert`: Revert a previous commit

**Scopes:**
- `components`, `utils`, `hooks`, `styles`, `config`, `pages`, `public`, `scripts`, `types`, `deps`, `deps-dev`, `i18n`, `libs`

**Rules:**
- Max line length: 150 characters
- Use imperative mood ("add" not "added")
- Lowercase subject line
- No period at the end

Examples:
```bash
feat(components): add new article card component
fix(pages): resolve hydration error on blog page
docs(readme): update installation instructions
refactor(utils): simplify date formatting logic
```

#### Git Hooks

- **pre-commit**: Runs lint-staged (ESLint on changed files), blocks direct commits to protected branches
- **commit-msg**: Validates commit messages with commitlint
- **pre-push**: Additional validation before push
- **post-merge**: Runs after merge operations

### ESLint Configuration

Key rules and plugins:
- **@antfu/eslint-config**: Base configuration
- **@next/eslint-plugin-next**: Next.js specific rules
- **jsx-a11y**: Accessibility linting
- **sonarjs**: Code quality and complexity
- **security**: Security best practices
- **no-secrets**: Prevents committing secrets
- **i18next**: Internationalization (warns on literal strings)
- **react-compiler**: React compiler optimizations
- **playwright**: E2E test linting

Important conventions:
- Arrow functions always use parentheses
- 1TBS brace style
- No trailing commas
- kebab-case for filenames
- Import sorting with specific groups (React → Next.js → External → Internal)

### Internationalization (i18n)

- **Supported locales**: en (English), fr (French), de (German)
- **Files**: `src/locales/{locale}.json`
- **Usage**: `getTranslations()` from next-intl
- **Convention**: Organize keys by feature/page
- **Literal strings**: Avoided in components (ESLint warns)

Example:
```typescript
import { getTranslations } from 'next-intl/server'

export async function MyPage() {
  const t = await getTranslations('home')

  return <h1>{t('title')}</h1>
}
```

Translation file structure:
```json
{
  "home": {
    "title": "Welcome",
    "description": "This is my portfolio"
  }
}
```

### Content Management with Velite

- **Content location**: `src/contents/`
- **Content types**: articles, projects, categories, tags
- **Format**: MDX (Markdown + JSX)
- **Generated types**: `.velite/index.ts` (auto-generated, gitignored)
- **Access content**: Import from `contents` alias

Example article frontmatter:
```mdx
---
title: "Article Title"
description: "Article description"
publishedAt: "2024-01-01"
category: "web-development"
tags: ["nextjs", "react"]
status: "published" # or "draft"
---

Article content here...
```

Access in code:
```typescript
import { allArticles, allProjects } from 'contents'

// Articles are auto-sorted by publishedAt (newest first)
// Projects are auto-sorted by createdAt (newest first)
// Drafts are filtered out in production
```

## Creating New Components

### Step 1: Determine Component Type

Ask: "Can this be broken down further?"
- No → **Atom**
- Yes, but simple → **Molecule**
- Yes, and complex → **Organism**

### Step 2: Create Component File

```bash
# Create the component file
touch src/components/{atoms|molecules|organisms}/component-name.tsx

# Create corresponding test file
touch tests/components/{atoms|molecules|organisms}/component-name.test.tsx
```

### Step 3: Implement Component

Use the component structure template shown above in "Code Style" section.

### Step 4: Export Component

Add to barrel file:
```typescript
// src/components/atoms/index.ts
export * from './component-name'
```

### Step 5: Write Tests

```typescript
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { ComponentName } from '~/components/atoms/component-name'

describe('ComponentName', () => {
  it('renders correctly', () => {
    render(<ComponentName>Test</ComponentName>)
    expect(screen.getByText('Test')).toBeInTheDocument()
  })

  it('applies custom className', () => {
    render(<ComponentName className="test-class">Test</ComponentName>)
    expect(screen.getByText('Test')).toHaveClass('test-class')
  })
})
```

## Creating New Pages

### Step 1: Choose Directory

- Main pages → `src/app/(pages)/page-name/page.tsx`
- API routes → `src/app/(routes)/api/route-name/route.ts`

### Step 2: Create Page Component

```typescript
import type { Metadata } from 'next'

import { getTranslations } from 'next-intl/server'

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('pageName')

  return {
    title: t('page.title'),
    description: t('page.description')
  }
}

export default async function PageName() {
  const t = await getTranslations('pageName')

  return (
    <div>
      <h1>{t('page.heading')}</h1>
      {/* Page content */}
    </div>
  )
}
```

### Step 3: Add Translations

Update locale files:
```json
// src/locales/en.json
{
  "pageName": {
    "page": {
      "title": "Page Title",
      "description": "Page description",
      "heading": "Welcome to the Page"
    }
  }
}
```

Repeat for all supported locales (fr.json, de.json).

### Step 4: Optional Files

- **Loading state**: `loading.tsx`
- **Error boundary**: `error.tsx` (must be Client Component)
- **Not found**: `not-found.tsx`
- **Custom layout**: `layout.tsx`

### Step 5: Update Navigation (if needed)

```typescript
// src/constants/pages.ts
export const PAGES = [
  { path: '/', title: 'home' },
  { path: '/blog', title: 'blog' },
  { path: '/new-page', title: 'newPage' }, // Add your page
] as const
```

## Testing

### Unit Tests (Vitest)

```bash
# Run all unit tests
pnpm test

# Run with coverage
pnpm test:coverage

# Run in watch mode
pnpm test --watch
```

Test files location: `tests/` directory mirroring `src/` structure

### E2E Tests (Playwright)

```bash
# Run E2E tests
pnpm test:e2e

# Run with UI
pnpm test:e2e:ui

# View report
pnpm test:e2e:report
```

Test files: `tests/**/*.spec.ts`

## Common Tasks

### Adding a New Dependency

```bash
# Production dependency
pnpm add package-name

# Dev dependency
pnpm add -D package-name
```

### Running Scripts

```bash
# Development with Turbopack and HTTPS
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start

# Type checking
pnpm typecheck

# Linting
pnpm lint
pnpm lint:fix

# Content processing
pnpm velite:dev   # Watch mode
pnpm velite:build # Build once

# Clean build artifacts
pnpm clean        # Keep node_modules
pnpm clean:all    # Remove everything
```

### Environment Variables

1. Copy `.env.example` to `.env.local`
2. Fill in required values
3. Never commit `.env.local` or any file with secrets
4. Reference in code: `process.env.VARIABLE_NAME`

## Best Practices for AI Assistants

### When Reading Code

1. **Check TypeScript types**: All files use strict TypeScript
2. **Follow path aliases**: Use `~/` for src imports, `contents` for Velite data
3. **Respect atomic design**: Understand component hierarchy
4. **Check translations**: Most user-facing text should use i18n

### When Writing Code

1. **Server Components first**: Default to Server Components, only use Client Components when necessary
2. **Type everything**: No implicit any, define proper types
3. **Use utilities**: `cx()` for classes, existing hooks and utils
4. **Follow naming**: kebab-case files, PascalCase components
5. **Accessibility**: Include proper ARIA attributes, semantic HTML
6. **Responsive**: Mobile-first, test all screen sizes
7. **Dark mode**: Support both themes
8. **i18n**: Use translation keys, not hardcoded strings
9. **Test coverage**: Write tests for new components/features
10. **Git commits**: Follow conventional commits format

### When Refactoring

1. **Check dependencies**: Understand component usage before changing
2. **Update tests**: Ensure tests still pass after refactoring
3. **Type safety**: Run `pnpm typecheck` to verify
4. **Lint**: Run `pnpm lint` to catch issues
5. **Build**: Verify `pnpm build` succeeds

### Security Considerations

1. **No secrets**: Never commit API keys, tokens, or credentials
2. **Input validation**: Validate all user inputs
3. **XSS prevention**: Sanitize user-generated content
4. **Dependencies**: Keep dependencies updated
5. **ESLint security**: Address security plugin warnings

## Configuration Files Reference

- **`package.json`**: Dependencies and scripts
- **`tsconfig.json`**: TypeScript strict configuration
- **`next.config.mjs`**: Next.js config with Velite integration, rewrites for feeds/resume
- **`eslint.config.mjs`**: Comprehensive ESLint setup
- **`tailwind.config.ts`**: Tailwind CSS configuration (implied from usage)
- **`velite.config.ts`**: Content management configuration
- **`vitest.config.ts`**: Unit test configuration
- **`playwright.config.ts`**: E2E test configuration
- **`.commitlintrc`**: Commit message rules
- **`.lintstagedrc`**: Pre-commit linting configuration
- **`.editorconfig`**: Editor settings for consistency

## Debugging Tips

### Build Issues

```bash
# Clear all caches and rebuild
pnpm clean:all
pnpm install
pnpm build
```

### Type Errors

```bash
# Run type checking
pnpm typecheck

# Check Velite-generated types
ls .velite/  # Should contain index.ts and content types
```

### Velite Content Issues

```bash
# Rebuild content
pnpm velite:build

# Watch mode for content development
pnpm velite:dev
```

### Import Errors

- Verify path alias (`~/` for src, `contents` for Velite)
- Check barrel exports in `index.ts` files
- Ensure file exists and is exported

## Additional Resources

- **Architecture**: See `ARCHITECTURE.md` for detailed architecture
- **Contributing**: See `CONTRIBUTING.md` for contribution guidelines
- **Guides**: Check `docs/` directory for specific how-to guides
  - `docs/pages/adding-pages.md` - Detailed page creation guide
  - `docs/components/creating-components.md` - Detailed component creation guide
- **Security**: See `SECURITY.md` for security policies
- **TODO**: See `TODO.md` for planned features and improvements

## Quick Reference

### Common Commands

```bash
pnpm dev              # Start development server
pnpm build            # Build for production
pnpm test             # Run unit tests
pnpm test:e2e         # Run E2E tests
pnpm lint:fix         # Fix linting issues
pnpm typecheck        # Check TypeScript
```

### Import Patterns

```typescript
// React and Next.js
import { useState } from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

// Components (use barrel exports)
import { Button, Link } from '~/components/atoms'

// Utilities
import { cx } from '~/utils/cx'

// Content
import { allArticles } from 'contents'

// Translations
import { getTranslations } from 'next-intl/server'
```

### File Creation Checklist

When creating a new component:
- [ ] Create component file in appropriate atomic level
- [ ] Define types with proper TypeScript
- [ ] Use `cx()` for class merging
- [ ] Add displayName
- [ ] Export from barrel file
- [ ] Create test file
- [ ] Write basic tests
- [ ] Check accessibility
- [ ] Verify dark mode support
- [ ] Ensure responsive design

When creating a new page:
- [ ] Create `page.tsx` in appropriate directory
- [ ] Add `generateMetadata` function
- [ ] Use Server Component by default
- [ ] Add translations to all locale files
- [ ] Create `loading.tsx` if needed
- [ ] Create `error.tsx` if needed
- [ ] Update navigation if needed
- [ ] Test responsive layout
- [ ] Verify SEO metadata
- [ ] Check accessibility

---

**Last Updated**: 2025-11-14
**Next.js Version**: 15.3.1
**Node Version**: 22.x
**Package Manager**: pnpm 10.10.0+

This guide should be updated whenever significant architectural changes or new conventions are introduced.
