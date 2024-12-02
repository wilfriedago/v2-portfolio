'use client'

import { AnimatePresence, motion } from 'motion/react'

import { Link } from '@/components/atoms'
import { cx } from '@/utils/cx'

type BackLinkProps = React.ComponentProps<typeof Link>

export const BackLink = ({ className, href, title, ...props }: BackLinkProps) => {
  const iconVariants = {
    initial: {
      opacity: 0
    },
    animate: {
      opacity: 1
    },
    exit: {
      opacity: 0
    }
  }

  const linkVariants = {
    initial: {
      x: -10
    },
    animate: {
      x: 0
    },
    exit: {
      x: -10
    }
  }

  return (
    <Link href={href} className={cx('w-fit flex gap-x-4', className)} {...props}>
      <AnimatePresence mode="wait">
        <motion.span initial="initial" exit="exit" whileHover="animate" className="flex gap-x-2 items-center">
          <motion.svg variants={iconVariants} xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" className="size-6">
            <path fill="currentColor" d="m10 18l-6-6l6-6l1.4 1.45L7.85 11H20v2H7.85l3.55 3.55z"></path>
          </motion.svg>
          <motion.span variants={linkVariants} className="text-sm">
            {title}
          </motion.span>
        </motion.span>
      </AnimatePresence>
    </Link>
  )
}
