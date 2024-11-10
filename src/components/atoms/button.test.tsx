import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { Button } from './button'

describe('button component', () => {
  it('renders correctly with default props', () => {
    render(<Button>Click me</Button>)

    const button = screen.getByRole('button', { name: /click me/i })

    expect(button).toBeInstanceOf(HTMLButtonElement)
    expect(button.tagName).toBe('BUTTON')
    expect(button.className).toBe('inline-flex items-center justify-center gap-2 rounded-md outline-offset-2 transition active:transition-none disabled:cursor-not-allowed disabled:opacity-50 bg-zinc-800 font-semibold text-zinc-100 active:bg-zinc-800 active:text-zinc-100/70 hocus:bg-zinc-700 dark:bg-zinc-700 dark:active:bg-zinc-700 dark:active:text-zinc-100/70 dark:hocus:bg-zinc-600 px-3 py-2 text-sm')
  })

  it('applies the correct variant and size classes', () => {
    render(<Button variant="secondary" size="lg">Click me</Button>)

    const button = screen.getByRole('button', { name: /click me/i })

    expect(button.className).toBe('inline-flex items-center justify-center gap-2 rounded-md outline-offset-2 transition active:transition-none disabled:cursor-not-allowed disabled:opacity-50 bg-zinc-50 font-medium text-zinc-900 active:bg-zinc-100 active:text-zinc-900/60 hocus:bg-zinc-100 dark:bg-zinc-800/50 dark:text-zinc-300 dark:active:bg-zinc-800/50 dark:active:text-zinc-50/70 dark:hocus:bg-zinc-800 dark:hocus:text-zinc-50 px-4 py-3 text-base')
  })

  it('renders as a different component when asChild is true', () => {
    render(
      <Button asChild>
        <a href="/test">Click me</a>
      </Button>
    )

    const link = screen.getByRole('link', { name: /click me/i })

    expect(link).toBeInstanceOf(HTMLAnchorElement)
    expect(link.tagName).toBe('A')
    expect((link as HTMLAnchorElement).href).toBe('http://localhost:3000/test')
  })

  it('handles click events', async () => {
    const handleClick = vi.fn()

    render(<Button onClick={handleClick}>Click me</Button>)

    const button = screen.getByRole('button', { name: /click me/i })

    await userEvent.click(button)
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('is disabled when the disabled prop is set', () => {
    render(<Button disabled>Click me</Button>)
    const button = screen.getByRole('button', { name: /click me/i })
    expect(button).toBeDisabled()
  })
})
