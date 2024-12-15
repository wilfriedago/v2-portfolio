'use client'

import { type RefObject, useEffect } from 'react'

/**
 * Custom hook that triggers a handler function when a click or touch event occurs outside of the specified element.
 *
 * @template T - The type of the HTML element.
 * @param {RefObject<T>} ref - A React ref object pointing to the element to detect outside clicks for.
 * @param {(event: MouseEvent | TouchEvent) => void} handler - A function to be called when a click or touch event occurs outside the specified element.
 *
 * @example
 * const ref = useRef<HTMLDivElement>(null);
 * useClickOutside(ref, () => {
 *   console.log('Clicked outside');
 * });
 */
export function useClickOutside<T extends HTMLElement>(ref: RefObject<T | null>, handler: (_event: MouseEvent | TouchEvent) => void): void {
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (!ref.current || ref.current.contains(event.target as Node)) {
        return
      }

      handler(event)
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('touchstart', handleClickOutside)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('touchstart', handleClickOutside)
    }
  }, [ref, handler])
}
