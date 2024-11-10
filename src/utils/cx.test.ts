/* eslint-disable tailwindcss/no-custom-classname, tailwindcss/no-contradicting-classname */
import { describe, expect, it } from 'vitest'

import { cx } from './cx'

const isFalse = false

describe('cx utils', () => {
  it('should merge class names correctly', () => {
    const result = cx('class1', 'class2')
    expect(result).toBe('class1 class2')
  })

  it('should handle conditional class names', () => {
    const result = cx('class1', isFalse && 'class2', 'class3')
    expect(result).toBe('class1 class3')
  })

  it('should merge Tailwind classes correctly', () => {
    const result = cx('p-4', 'p-2')
    expect(result).toBe('p-2')
  })

  it('should handle undefined and null values gracefully', () => {
    const result = cx('class1', undefined, null, 'class2')
    expect(result).toBe('class1 class2')
  })

  it('should handle arrays of class names', () => {
    const result = cx(['class1', 'class2'], 'class3')
    expect(result).toBe('class1 class2 class3')
  })

  it('should handle objects with boolean values', () => {
    const result = cx({ class1: true, class2: false, class3: true })
    expect(result).toBe('class1 class3')
  })
})
