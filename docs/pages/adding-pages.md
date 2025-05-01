# Adding New Pages

This guide explains how to add new pages to your Next.js application using the App Router.

## Page Structure in App Router

The project follows Next.js App Router conventions with pages organized in the `src/app/` directory:

- `src/app/(pages)/` - Contains main website pages with shared layout
- `src/app/(routes)/` - Contains API routes and special routes

## Adding a New Page

### 1. Create the Page File

To add a new page, create a `page.tsx` file in the appropriate directory. For example, for a contact page:

```
src/app/(pages)/contact/page.tsx
```

### 2. Page Component Structure

```tsx
import type { Metadata } from 'next'

import { getTranslations } from 'next-intl/server'

// Define the page metadata
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('contact')

  return {
    title: t('page.title'),
    description: t('page.description')
  }
}

// Page component
export default async function ContactPage() {
  const t = await getTranslations('contact')

  return (
    <div className="py-16">
      <h1 className="text-3xl font-bold">{t('page.heading')}</h1>

      <div className="mt-8">
        {/* Page content */}
        <p>{t('page.intro')}</p>

        {/* Add your page components here */}
      </div>
    </div>
  )
}
```

### 3. Adding a Layout (Optional)

If your page needs a custom layout, create a `layout.tsx` file in the same directory:

```tsx
// src/app/(pages)/contact/layout.tsx
import type { Metadata } from 'next'

export const metadata: Metadata = {
  // Static metadata
}

export default function ContactLayout({ children }: React.PropsWithChildren) {
  return (
    <div className="contact-layout">
      {/* Custom layout elements */}
      <div className="contact-container">
        {children}
      </div>
    </div>
  )
}
```

### 4. Adding to Navigation (Optional)

Update the navigation menu in `src/constants/pages.ts` to include your new page:

```typescript
export const PAGES = [
  // Existing pages
  { path: '/', title: 'home' },
  { path: '/blog', title: 'blog' },
  // Add your new page
  { path: '/contact', title: 'contact' },
] as const
```

### 5. Adding Translation Keys

Add translation keys for your page in the locale files:

```json
// src/locales/en.json
{
  "contact": {
    "page": {
      "title": "Contact",
      "description": "Get in touch with me",
      "heading": "Contact Me",
      "intro": "Have questions or want to work together? Fill out the form below."
    }
  }
}
```

Repeat for all supported languages (fr.json, de.json).

### 6. Special Pages

#### Loading State

Add a loading state by creating `loading.tsx`:

```tsx
// src/app/(pages)/contact/loading.tsx
import { BlocksWave } from '~/components/atoms/icons'

export default function ContactLoading() {
  return (
    <div className="flex items-center justify-center py-20">
      <BlocksWave className="h-12 w-12 animate-pulse text-zinc-400" />
    </div>
  )
}
```

#### Error Handling

Add error handling with `error.tsx`:

```tsx
'use client'

import { useEffect } from 'react'

import { Button, Link } from '~/components/atoms'

export default function ContactError({
  error,
  reset
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error)
  }, [error])

  return (
    <div className="py-16 text-center">
      <h1 className="text-2xl font-bold">Something went wrong</h1>
      <p className="mt-4 text-zinc-600 dark:text-zinc-400">
        {error.message || 'An error occurred on this page.'}
      </p>
      <div className="mt-8 flex items-center justify-center gap-4">
        <Button onClick={reset}>Try again</Button>
        <Button variant="secondary" asChild>
          <Link href="/">Go home</Link>
        </Button>
      </div>
    </div>
  )
}
```

#### Not Found

Add a not found page with `not-found.tsx`:

```tsx
// src/app/(pages)/contact/not-found.tsx
import { Button, Link } from '~/components/atoms'

export default function ContactNotFound() {
  return (
    <div className="py-16 text-center">
      <h1 className="text-2xl font-bold">Page Not Found</h1>
      <p className="mt-4 text-zinc-600 dark:text-zinc-400">
        The contact page you're looking for doesn't exist.
      </p>
      <div className="mt-8 flex items-center justify-center">
        <Button variant="secondary" asChild>
          <Link href="/">Go home</Link>
        </Button>
      </div>
    </div>
  )
}
```

## Dynamic Routes

For dynamic routes like blog posts or projects:

```
src/app/(pages)/blog/[slug]/page.tsx
```

```tsx
import { notFound } from 'next/navigation'

import { allArticles } from 'velite/generated'

export async function generateStaticParams() {
  return allArticles.map((article) => ({
    slug: article.slug
  }))
}

export default async function BlogPostPage({
  params
}: {
  params: { slug: string }
}) {
  const article = allArticles.find((article) => article.slug === params.slug)

  if (!article) {
    return notFound()
  }

  return (
    <article>
      <h1>{article.title}</h1>
      {/* Article content */}
    </article>
  )
}
```

## API Routes

For API routes, create a route handler in the `src/app/(routes)/` directory:

```tsx
// src/app/(routes)/api/contact/route.ts
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()

    // Process form submission
    // Send email, save to database, etc.

    return NextResponse.json({ success: true, message: 'Form submitted successfully', data })
  } catch (error) {
    console.error(error) // Log the error to an error reporting service or console
    return NextResponse.json(
      { error: 'Failed to submit form' },
      { status: 500 }
    )
  }
}
```

## Best Practices for Pages

- Keep page components focused on layout and composition
- Extract complex logic to hooks or utility functions
- Use Server Components for data fetching when possible
- Add proper SEO metadata for each page
- Implement appropriate loading, error, and not found states
- Make pages accessible with proper headings, landmarks, and ARIA attributes
- Ensure responsive design for all screen sizes
