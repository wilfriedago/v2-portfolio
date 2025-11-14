# Test Implementation Plan

**Status**: In Progress
**Target Coverage**: 65-70%
**Timeline**: 8-12 weeks
**Last Updated**: 2025-11-14

## Executive Summary

This document outlines the comprehensive testing strategy for the portfolio website. Starting from 10.48% coverage (85 tests), we aim to achieve 65-70% coverage (~300-400 tests) through systematic implementation of unit, integration, and E2E tests.

## Current State (Baseline)

### Test Coverage: 10.48%
- **Test Files**: 17 passing
- **Total Tests**: 150 passing
- **Well-tested**: Utils (92%), Constants (100%), Articles services (88%)
- **Untested**: Components (0%), API routes (0%), Middleware (0%), Most hooks (0%)

### Testing Infrastructure
- ✅ Vitest configured for unit tests
- ✅ Playwright configured for E2E tests
- ✅ Testing Library + Jest DOM installed
- ✅ Test setup file with automatic cleanup
- ❌ No coverage thresholds
- ❌ No CI/CD test automation
- ❌ No test helpers/utilities

## Testing Strategy

### Pyramid Approach
1. **Unit Tests** (70%): Components, hooks, utilities, services
2. **Integration Tests** (20%): API routes, module interactions
3. **E2E Tests** (10%): Critical user journeys

### Priority Matrix
| Priority | Area | Rationale | Status |
|----------|------|-----------|--------|
| P0 (Critical) | Module Services | Core business logic | ✅ Done |
| P0 (Critical) | Middleware Security | Security headers, CSP | ⏳ Pending |
| P1 (High) | Atom Components | UI foundation | ✅ Button, Link done |
| P1 (High) | Custom Hooks | Reusable logic | ⏳ Partial |
| P2 (Medium) | Molecule Components | Complex UI | ⏳ Pending |
| P2 (Medium) | API Routes | External integrations | ⏳ Pending |
| P3 (Low) | Organism Components | Page sections | ⏳ Pending |
| P3 (Low) | E2E Critical Paths | User journeys | ✅ Blog, Projects done |

## Implementation Phases

### ✅ Phase 0: Quick Wins (Week 1-2) - COMPLETED
**Goal**: Boost coverage to ~25% with high-ROI tests

**Completed**:
- [x] Projects, Categories, Tags service tests (29 tests)
- [x] Button component tests (18 tests)
- [x] Link component tests (18 tests)
- [x] Blog E2E tests (7 tests)
- [x] Projects E2E tests (7 tests)
- [x] Test setup infrastructure

**Results**: 150 tests passing (up from 85)

### Phase 1: Core Components (Week 3-4)
**Goal**: 40% coverage

**Atom Components** (Priority Order):
- [ ] Input component (15 tests)
  - Text, email, password types
  - Validation states
  - Error messages
  - Accessibility
- [ ] Tooltip component (10 tests)
  - Positioning
  - Trigger events
  - Content rendering
- [ ] Image component (12 tests)
  - Loading states
  - Alt text
  - Responsive sizes
  - Error handling
- [ ] MDX component (8 tests)
  - Code blocks
  - Custom components
  - Styling

**Molecule Components** (Critical):
- [ ] Pagination component (20 tests)
  - Page navigation
  - Edge cases (first/last)
  - Disabled states
- [ ] Card component (15 tests)
  - Variants
  - Content rendering
  - Clickable/non-clickable
- [ ] Navbar component (18 tests)
  - Mobile menu
  - Active states
  - Navigation

**Estimated**: +98 tests

### Phase 2: Custom Hooks (Week 5)
**Goal**: 50% coverage

- [ ] use-debounce (10 tests)
  - Delay functionality
  - Cleanup
  - Multiple calls
- [ ] use-click-outside (12 tests)
  - Click detection
  - Multiple refs
  - Touch events
- [ ] Complete use-utm coverage (5 tests)
- [ ] Complete use-window-size coverage (3 tests)

**Estimated**: +30 tests

### Phase 3: API Routes & Integration (Week 6-7)
**Goal**: 58% coverage

**API Routes**:
- [ ] /track route (15 tests)
  - Spotify currently playing
  - Recently played fallback
  - Error handling
  - Cache headers
- [ ] /feed/[format] route (12 tests)
  - RSS generation
  - Atom generation
  - Content filtering
- [ ] /og route (10 tests)
  - Image generation
  - Token validation
  - Cache control
- [ ] /stats route (8 tests)
- [ ] /github route (8 tests)

**External Libraries** (with mocks):
- [ ] Spotify lib (20 tests)
  - Token refresh
  - API calls
  - Error scenarios
- [ ] Wakatime lib (10 tests)

**Estimated**: +83 tests

### Phase 4: Middleware & Security (Week 8)
**Goal**: 65% coverage

- [ ] Middleware security headers (25 tests)
  - CSP policies
  - CORS handling
  - Security headers
  - i18n routing
  - Cookie management

**Estimated**: +25 tests

### Phase 5: E2E Critical Paths (Week 9-10)
**Goal**: 70% coverage

- [ ] Blog article detail (10 tests)
- [ ] Project detail (10 tests)
- [ ] Navigation flows (15 tests)
- [ ] i18n language switching (8 tests)
- [ ] Theme switching (6 tests)
- [ ] Contact form (if applicable) (8 tests)
- [ ] Search functionality (if applicable) (10 tests)

**Estimated**: +67 tests

## Test Patterns & Guidelines

### Unit Test Template
```typescript
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { ComponentName } from './component-name'

describe('ComponentName', () => {
  it('renders correctly', () => {
    render(<ComponentName>Test</ComponentName>)
    expect(screen.getByText('Test')).toBeInTheDocument()
  })

  it('handles user interaction', async () => {
    const handleClick = vi.fn()
    const user = userEvent.setup()

    render(<ComponentName onClick={handleClick} />)
    await user.click(screen.getByRole('button'))

    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('applies variants correctly', () => {
    render(<ComponentName variant="primary" />)
    expect(screen.getByRole('button')).toHaveClass('expected-class')
  })

  it('is accessible', () => {
    render(<ComponentName />)
    const element = screen.getByRole('button')
    expect(element).toHaveAttribute('aria-label')
  })
})
```

### E2E Test Template
```typescript
import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test.describe('Feature Name', () => {
  test('critical user flow', async ({ page }) => {
    await page.goto('/path')

    // Interact
    await page.click('button')

    // Assert
    await expect(page.locator('h1')).toBeVisible()
  })

  test('has no accessibility violations', async ({ page }) => {
    await page.goto('/path')
    const results = await new AxeBuilder({ page }).analyze()
    expect(results.violations).toEqual([])
  })

  test('is responsive', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto('/path')
    await expect(page.locator('h1')).toBeVisible()
  })
})
```

### API Route Test Template
```typescript
import { describe, expect, it, vi } from 'vitest'
import { GET } from './route'

// Mock external dependencies
vi.mock('~/libs/spotify', () => ({
  getCurrentlyPlaying: vi.fn()
}))

describe('API Route', () => {
  it('returns success response', async () => {
    const response = await GET()
    expect(response.status).toBe(200)
  })

  it('handles errors gracefully', async () => {
    // Mock error
    vi.mocked(getCurrentlyPlaying).mockRejectedValue(new Error('API Error'))

    const response = await GET()
    expect(response.status).toBe(500)
  })
})
```

## Quality Standards

### Definition of Done for Tests
- [ ] Test passes consistently
- [ ] Covers happy path and error cases
- [ ] Tests accessibility where applicable
- [ ] No console errors/warnings
- [ ] Clear, descriptive test names
- [ ] Follows established patterns
- [ ] Documented if complex

### Coverage Targets
| Area | Target | Current |
|------|--------|---------|
| Utils | 90%+ | 92% ✅ |
| Services | 85%+ | 50% ⏳ |
| Components | 70%+ | 0% ❌ |
| Hooks | 80%+ | 25% ❌ |
| API Routes | 60%+ | 0% ❌ |
| Middleware | 75%+ | 0% ❌ |
| **Overall** | **65-70%** | **10.48%** |

## Infrastructure Improvements

### Vitest Config Updates
- [x] Add setup file
- [ ] Add coverage thresholds
- [ ] Configure exclude patterns
- [ ] Add test reporters

### CI/CD Integration
- [ ] Run tests on PR
- [ ] Generate coverage reports
- [ ] Block merge if tests fail
- [ ] Block merge if coverage drops

### Test Utilities
- [ ] Custom render function with providers
- [ ] Mock data factories
- [ ] Common test helpers
- [ ] Accessibility test utilities

## Success Metrics

### Quantitative
- **Coverage**: 10.48% → 65-70%
- **Test Count**: 150 → 350-400
- **Test Files**: 17 → 50-60
- **Test Speed**: <15s for unit tests
- **E2E Speed**: <3min for full suite

### Qualitative
- No flaky tests
- Clear test failure messages
- Easy to add new tests
- Comprehensive error scenarios
- Good accessibility coverage

## Risks & Mitigation

| Risk | Impact | Mitigation |
|------|--------|------------|
| Flaky E2E tests | High | Use waitFor, avoid timeouts, mock external APIs |
| Slow test suite | Medium | Parallelize, mock heavy operations |
| Low team adoption | High | Clear docs, templates, pair programming |
| External API dependencies | Medium | Mock all external calls, use MSW |
| Complex component testing | Medium | Test Library best practices, atomic design |

## Next Steps

1. **Immediate** (This Week):
   - [x] Complete quick wins (Phase 0)
   - [ ] Set up coverage thresholds
   - [ ] Create GitHub Actions workflow

2. **Short Term** (Next 2 Weeks):
   - [ ] Implement Phase 1 (Core Components)
   - [ ] Create test helpers/utilities
   - [ ] Document testing patterns

3. **Medium Term** (Next Month):
   - [ ] Complete Phases 2-3 (Hooks, API Routes)
   - [ ] Achieve 50%+ coverage
   - [ ] CI/CD integration

4. **Long Term** (Next Quarter):
   - [ ] Complete all phases
   - [ ] Achieve 65-70% coverage
   - [ ] Establish testing culture

## Resources

- **Testing Library Docs**: https://testing-library.com/
- **Vitest Docs**: https://vitest.dev/
- **Playwright Docs**: https://playwright.dev/
- **Kent C. Dodds Testing Principles**: https://kentcdodds.com/blog/common-mistakes-with-react-testing-library
- **Project CLAUDE.md**: `/CLAUDE.md` (conventions & patterns)

## Appendix

### Test File Locations
- **Unit Tests**: Colocated with source (`src/**/*.test.tsx`)
- **E2E Tests**: `/tests/pages/*.spec.ts`
- **Setup**: `/tests/setup.ts`
- **Helpers**: `/tests/helpers/` (to be created)

### Commands
```bash
# Run all tests
pnpm test

# Run with coverage
pnpm test:coverage

# Run E2E tests
pnpm test:e2e

# Run specific test
pnpm test <filename>

# Watch mode
pnpm test --watch
```

---

**Document Owner**: Development Team
**Review Frequency**: Bi-weekly
**Next Review**: 2025-11-28
