import { render as rtlRender, type RenderOptions } from '@testing-library/react'
import { NextIntlClientProvider } from 'next-intl'
import { ThemeProvider } from 'next-themes'
import type { ReactElement } from 'react'

// Import default English translations for tests
import messages from '~/locales/en.json'

type CustomRenderOptions = {
  locale?: string
  messages?: Record<string, unknown>
  theme?: 'light' | 'dark' | 'system'
} & Omit<RenderOptions, 'wrapper'>

/**
 * Custom render function that wraps components with necessary providers
 * @param ui - The component to render
 * @param options - Render options including locale, messages, and theme
 */
export function render(
  ui: ReactElement,
  {
    locale = 'en',
    messages: customMessages = messages,
    theme = 'light',
    ...renderOptions
  }: CustomRenderOptions = {}
) {
  function Wrapper({ children }: { children: React.ReactNode }) {
    return (
      <NextIntlClientProvider locale={locale} messages={customMessages}>
        <ThemeProvider
          attribute="class"
          defaultTheme={theme}
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </NextIntlClientProvider>
    )
  }

  return rtlRender(ui, { wrapper: Wrapper, ...renderOptions })
}

// Re-export everything from testing library
export * from '@testing-library/react'
export { userEvent } from '@testing-library/user-event'
