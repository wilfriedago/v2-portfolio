# Creating Components

This guide explains how to create new components in the project following the atomic design methodology.

## Atomic Design Overview

The project uses the atomic design methodology, which categorizes components as:

1. **Atoms**: Basic building blocks (buttons, inputs, icons)
2. **Molecules**: Groups of atoms working together (cards, form fields)
3. **Organisms**: Complex UI sections composed of molecules and atoms (header, footer)

## Creating a New Component

### 1. Determine the Component Type

First, decide whether your component is an atom, molecule, or organism:

- **Atom**: If it's a basic UI element that can't be broken down further
- **Molecule**: If it combines multiple atoms for a specific purpose
- **Organism**: If it's a complex section that forms a distinct part of the UI

### 2. Create the Component File

Create a new TypeScript file in the appropriate directory:

```
src/components/atoms/your-component.tsx
src/components/molecules/your-component.tsx
src/components/organisms/your-component.tsx
```

### 3. Component Structure

Follow this pattern for consistency:

```tsx
// Import dependencies
import { tv, type VariantProps } from 'tailwind-variants'

import { cx } from '~/utils/cx'

// Define variants (if applicable)
const componentVariants = tv({
  base: 'base-styles-here',
  variants: {
    // Define variants as needed
    size: {
      sm: 'text-sm',
      md: 'text-base',
      lg: 'text-lg'
    }
  },
  defaultVariants: {
    size: 'md'
  }
})

// Define props type
export type YourComponentProps = {
  // Add your custom props
} & React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof componentVariants>

// Component definition
export function YourComponent({
  className,
  size,
  children,
  ...props
}: YourComponentProps) {
  return (
    <div
      className={cx(componentVariants({ size, className }))}
      {...props}
    >
      {children}
    </div>
  )
}

// Display name for dev tools
YourComponent.displayName = 'YourComponent'
```

### 4. Export the Component

Add your component to the appropriate barrel file for easy imports:

For atoms, add to `src/components/atoms/index.ts`:

```typescript
export * from './your-component'
```

### 5. Component Best Practices

- Use TypeScript for type safety
- Implement proper accessibility attributes
- Use Tailwind CSS for styling
- Keep components focused on a single responsibility
- Use tailwind-variants for component variants
- Add JSDoc comments for complex logic
- Include a proper displayName for debugging
- Make components responsive by default

### 6. Testing Components

Create a matching test file in the tests directory:

```
tests/components/atoms/your-component.test.tsx
tests/components/molecules/your-component.test.tsx
tests/components/organisms/your-component.test.tsx
```

Basic test structure:

```tsx
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { YourComponent } from '~/components/atoms/your-component'

describe('YourComponent', () => {
  it('renders correctly', () => {
    render(
      <YourComponent>
        Test
      </YourComponent>
    )
    expect(screen.getByText('Test')).toBeInTheDocument()
  })

  it('applies custom className', () => {
    render(
      <YourComponent className="test-class">
        Test
      </YourComponent>
    )
    expect(screen.getByText('Test')).toHaveClass('test-class')
  })
})
```

## Examples

### Atom Example

```tsx
// src/components/atoms/badge.tsx
import { tv, type VariantProps } from 'tailwind-variants'

import { cx } from '~/utils/cx'

const badgeVariants = tv({
  base: 'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
  variants: {
    variant: {
      default: 'bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-100',
      secondary: 'bg-zinc-200 text-zinc-900 dark:bg-zinc-700 dark:text-zinc-100',
      primary: 'bg-zinc-900 text-zinc-50 dark:bg-zinc-50 dark:text-zinc-900'
    }
  },
  defaultVariants: {
    variant: 'default'
  }
})

export type BadgeProps = {} & React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof badgeVariants>

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cx(badgeVariants({ variant, className }))} {...props} />
  )
}

Badge.displayName = 'Badge'
```

### Molecule Example

```tsx
import { tv, type VariantProps } from 'tailwind-variants'

// src/components/molecules/alert.tsx
import { CrossIcon } from '~/components/atoms/icons'
import { cx } from '~/utils/cx'

const alertVariants = tv({
  base: 'relative w-full rounded-lg border p-4',
  variants: {
    variant: {
      default: 'bg-white text-zinc-950 dark:bg-zinc-950 dark:text-zinc-50',
      info: 'border-blue-200 bg-blue-50 text-blue-800 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-200',
      warning: 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-200'
    }
  },
  defaultVariants: {
    variant: 'default'
  }
})

export type AlertProps = {
  icon?: React.ReactNode
  onClose?: () => void
} & React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof alertVariants>

export function Alert({
  className,
  variant,
  children,
  icon,
  onClose,
  ...props
}: AlertProps) {
  return (
    <div
      className={cx(alertVariants({ variant, className }))}
      role="alert"
      {...props}
    >
      {icon && (
        <div className="mr-2">
          {icon}
        </div>
      )}
      <div className="flex-1">
        {children}
      </div>
      {onClose && (
        <button
          className="absolute right-2 top-2 rounded-md p-1 opacity-70 hover:opacity-100"
          onClick={onClose}
          aria-label="Close"
        >
          <CrossIcon className="h-4 w-4" />
        </button>
      )}
    </div>
  )
}

Alert.displayName = 'Alert'
```

This approach ensures consistency and maintainability across the component library.
