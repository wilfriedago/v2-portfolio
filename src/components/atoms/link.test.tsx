import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Link } from './link'

describe('Link', () => {
  it('renders with children', () => {
    render(<Link href="/test">Test Link</Link>)
    expect(screen.getByText('Test Link')).toBeInTheDocument()
  })

  it('renders internal links with Next.js Link', () => {
    render(<Link href="/about">About</Link>)
    const link = screen.getByRole('link')
    expect(link).toHaveAttribute('href', '/about')
  })

  it('renders external links with anchor tag', () => {
    render(<Link href="https://example.com">External</Link>)
    const link = screen.getByRole('link')
    expect(link).toHaveAttribute('href', 'https://example.com')
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('renders hash links with anchor tag', () => {
    render(<Link href="#section">Section</Link>)
    const link = screen.getByRole('link')
    expect(link).toHaveAttribute('href', '#section')
  })

  it('does not open internal links in new tab by default', () => {
    render(<Link href="/internal">Internal</Link>)
    const link = screen.getByRole('link')
    expect(link).not.toHaveAttribute('target', '_blank')
  })

  it('opens external links in new tab by default', () => {
    render(<Link href="https://example.com">External</Link>)
    const link = screen.getByRole('link')
    expect(link).toHaveAttribute('target', '_blank')
  })

  it('respects openInNewTab prop for internal links', () => {
    render(<Link href="/test" openInNewTab>Test</Link>)
    const link = screen.getByRole('link')
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('applies custom rel attribute', () => {
    render(<Link href="https://example.com" rel="nofollow">External</Link>)
    const link = screen.getByRole('link')
    expect(link).toHaveAttribute('rel', 'nofollow noopener noreferrer')
  })

  it('applies custom className', () => {
    render(<Link href="/test" className="custom-link">Link</Link>)
    const link = screen.getByRole('link')
    expect(link).toHaveClass('custom-link')
  })

  it('applies title attribute', () => {
    render(<Link href="/test" title="Test Title">Link</Link>)
    const link = screen.getByRole('link')
    expect(link).toHaveAttribute('title', 'Test Title')
  })

  it('handles object href with pathname', () => {
    render(<Link href={{ pathname: '/test' }}>Object Href</Link>)
    const link = screen.getByRole('link')
    expect(link).toHaveAttribute('href', '/test')
  })

  it('uses anchor tag when ignoreNextLink is true', () => {
    render(<Link href="/test" ignoreNextLink>Ignore Next</Link>)
    const link = screen.getByRole('link')
    expect(link).toBeInTheDocument()
  })

  it('does not prefetch when openInNewTab is true', () => {
    render(<Link href="/test" openInNewTab>New Tab</Link>)
    const link = screen.getByRole('link')
    expect(link).toHaveAttribute('target', '_blank')
  })

  it('handles empty href object', () => {
    render(<Link href={{}}>Empty Object</Link>)
    // Empty href makes link inaccessible by role, use getByText
    const link = screen.getByText('Empty Object')
    expect(link).toHaveAttribute('href', '')
  })

  it('handles string href', () => {
    render(<Link href="/test">String Href</Link>)
    const link = screen.getByRole('link')
    expect(link).toHaveAttribute('href', '/test')
  })

  it('adds noopener noreferrer for security on external links', () => {
    render(<Link href="https://malicious.com">Malicious</Link>)
    const link = screen.getByRole('link')
    const rel = link.getAttribute('rel')
    expect(rel).toContain('noopener')
    expect(rel).toContain('noreferrer')
  })

  it('respects custom target attribute when openInNewTab is true', () => {
    render(<Link href="/test" openInNewTab target="_blank">Custom Target</Link>)
    const link = screen.getByRole('link')
    expect(link).toHaveAttribute('target', '_blank')
  })

  it('spreads additional props', () => {
    render(<Link href="/test" data-testid="custom-link" aria-label="Custom">Link</Link>)
    const link = screen.getByTestId('custom-link')
    expect(link).toHaveAttribute('aria-label', 'Custom')
  })
})
