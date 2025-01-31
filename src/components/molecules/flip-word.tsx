'use client'

import { useCallback, useEffect, useState } from 'react'

import { AnimatePresence, motion } from 'motion/react'

import { cx } from '@/utils/cx'

type FlipWordsProps = {
  words: string[]
  duration?: number
  className?: string
}

export const FlipWords = ({ words, duration = 5000, className }: FlipWordsProps) => {
  const [currentWord, setCurrentWord] = useState(words[0] as string)
  const [isAnimating, setIsAnimating] = useState(false)

  const startAnimation = useCallback(() => {
    const word = words[words.indexOf(currentWord) + 1] ?? words[0] as string

    setCurrentWord(word)
    setIsAnimating(true)
  }, [currentWord, words])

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
    <AnimatePresence
      onExitComplete={() => {
        setIsAnimating(false)
      }}
    >
      <motion.div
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
        className={cx(
          'relative z-10 inline-block px-2 text-left text-neutral-900 dark:text-neutral-100',
          className
        )}
        key={currentWord}
      >
        {[...currentWord].map((word, wordIndex) => (
          <motion.span
            // eslint-disable-next-line react/no-array-index-key
            key={`${currentWord}-${wordIndex}`}
            initial={{ opacity: 0, y: 10, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{
              delay: wordIndex * 0.3,
              duration: 0.3
            }}
            className="inline-block whitespace-nowrap"
          >
            {[...word].map((letter, letterIndex) => (
              <motion.span
                // eslint-disable-next-line react/no-array-index-key
                key={`${currentWord}-${wordIndex}-${letterIndex}`}
                initial={{ opacity: 0, y: 10, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{
                  delay: wordIndex * 0.3 + letterIndex * 0.05,
                  duration: 0.2
                }}
                className="inline-block"
              >
                {letter}
              </motion.span>
            ))}
            <span className="inline-block">{' '}</span>
          </motion.span>
        ))}
      </motion.div>
    </AnimatePresence>
  )
}
