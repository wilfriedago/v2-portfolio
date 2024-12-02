'use client'

import { AnimatePresence, motion } from 'motion/react'

import type { Project } from 'contents'

import { Image, Link } from '@/components/atoms'
import { SharpArrowOutwardIcon } from '@/components/atoms/icons'
import { cx } from '@/utils/cx'

type ProjectCardProps = React.ComponentProps<typeof motion.div> & {
  project: Project
}

export const ProjectCard = ({ project, className, ...props }: ProjectCardProps) => {
  const { title, description, icon, preview, tags, slug } = project

  const variants = {
    initial: {
      scale: 1
    },
    exit: {
      scale: 1
    },
    expand: {
      scale: 1.1
    }
  }

  const buttonVariants = {
    initial: {
      opacity: 0
    },
    exit: {
      opacity: 0
    },
    expand: {
      opacity: 1
    }
  }

  const textVariants = {
    initial: {
      y: 0
    },
    exit: {
      y: 0
    },
    expand: {
      y: -10
    }
  }

  return (
    <motion.div className={cx('md:h-80 h-60 min-h-60 bg-transparent rounded-lg overflow-hidden relative group/card', className)} {...props}>
      <AnimatePresence mode="wait">
        <motion.div className="relative size-full" initial="initial" exit="exit" whileHover="expand">
          <motion.div className="block absolute inset-0 size-full bg-zinc-950/40 group-hover/card:bg-zinc-950/30 z-10 transition duration-500" />
          <motion.div variants={variants} transition={{ duration: 0.2, ease: 'easeOut' }} className="size-full relative bg-zinc-50 dark:bg-zinc-950">
            <Image
              src={preview.src}
              alt={title}
              width="600"
              height="600"
              style={{ viewTransitionName: `project-${slug}-image` }}
              className="object-cover object-center size-full aspect-square"
            />
          </motion.div>
          <motion.button variants={buttonVariants} title="View project" className="bg-emerald-700/50 size-10 absolute top-5 right-5 rounded-md z-10">
            <Link href={`/projects/${slug}`} className="size-full center">
              <span className="sr-only">View project</span>
              <SharpArrowOutwardIcon className="size-6 text-zinc-50" />
            </Link>
          </motion.button>
          <motion.div variants={textVariants} transition={{ duration: 0.5, ease: 'easeOut' }} className="text-zinc-50 absolute bottom-4 left-4 z-40">
            <Image
              src={icon}
              alt={title}
              width="40"
              height="40"
              className="rounded-full mb-2"
            />
            <Link href={`/projects/${slug}`}>
              <h3 className="text-lg text-zinc-100" style={{ viewTransitionName: `project-${slug}-title` }}>{title}</h3>
            </Link>
            <p className="text-sm text-zinc-200">{description}</p>
            <ul className="flex flex-wrap gap-2 mt-2 ease-out duration-300">
              {tags.map((tag) => (
                <li key={tag} style={{ fontSize: '0.7rem' }} className="text-emerald-200 bg-emerald-800/50 border border-emerald-600/50 px-2 py-1 rounded-full pointer-events-none">{tag}</li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}
