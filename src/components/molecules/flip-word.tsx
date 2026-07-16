'use client'

import { AnimatePresence, motion } from 'motion/react'

import { useCallback, useEffect, useState } from 'react'

import { cx } from '~/utils/cx'

type FlipWordsProps = {
  words: string[]
  duration?: number
  className?: string
}

export function FlipWords({ words, duration = 5000, className }: FlipWordsProps) {
  const [currentWord, setCurrentWord] = useState(() => words[0] ?? '')
  const [isAnimating, setIsAnimating] = useState(false)

  const startAnimation = useCallback(() => {
    const word = words[words.indexOf(currentWord) + 1] ?? words[0]

    if (word === undefined) {
      return
    }

    setCurrentWord(word)
    setIsAnimating(true)
  }, [currentWord, words])

  const handleAnimationComplete = useCallback(() => {
    setIsAnimating(false)
  }, [])

  useEffect(() => {
    if (!isAnimating) {
      const timer = setTimeout(() => {
        startAnimation()
      }, duration)

      return () => clearTimeout(timer)
    }

    return undefined
  }, [isAnimating, duration, startAnimation])

  return (
    <AnimatePresence onExitComplete={handleAnimationComplete}>
      <motion.div
        key={currentWord}
        className={cx('relative z-10 inline-block px-2 text-left text-neutral-900 dark:text-neutral-100', className)}
        initial={{
          opacity: 0,
          y: 10
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        transition={{
          type: 'spring',
          stiffness: 100,
          damping: 10
        }}
        exit={{
          opacity: 0,
          y: -40,
          x: 40,
          filter: 'blur(8px)',
          scale: 2,
          position: 'absolute'
        }}
      >
        {[...currentWord].map((word, wordIndex) => (
          <motion.span
            key={`${currentWord}-${wordIndex}`}
            className="inline-block whitespace-nowrap"
            initial={{
              opacity: 0,
              y: 10,
              filter: 'blur(8px)'
            }}
            animate={{
              opacity: 1,
              y: 0,
              filter: 'blur(0px)'
            }}
            transition={{
              delay: wordIndex * 0.3,
              duration: 0.3
            }}
          >
            {[...word].map((letter, letterIndex) => (
              <motion.span
                key={`${currentWord}-${wordIndex}-${letterIndex}`}
                className="inline-block"
                initial={{
                  opacity: 0,
                  y: 10,
                  filter: 'blur(8px)'
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  filter: 'blur(0px)'
                }}
                transition={{
                  delay: wordIndex * 0.3 + letterIndex * 0.05,
                  duration: 0.2
                }}
              >
                {letter}
              </motion.span>
            ))}
            <span className="inline-block">
              {' '}
            </span>
          </motion.span>
        ))}
      </motion.div>
    </AnimatePresence>
  )
}
