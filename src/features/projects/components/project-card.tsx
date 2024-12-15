'use client'

import type { Project } from 'contents'
import { AnimatePresence, motion } from 'motion/react'
import { useTranslations } from 'next-intl'

import { Image, Link } from '@/components/atoms'
import { SharpArrowOutwardIcon } from '@/components/atoms/icons'
import { cx } from '@/utils/cx'

type ProjectCardProps = React.ComponentProps<typeof motion.div> & {
  project: Project
}

export const ProjectCard = ({ project, className, ...props }: ProjectCardProps) => {
  const t = useTranslations('component.features.projects')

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
    <motion.div className={cx('group/card relative h-60 min-h-60 overflow-hidden rounded-lg bg-transparent md:h-80', className)} {...props}>
      <AnimatePresence mode="wait">
        <motion.div className="relative size-full" initial="initial" exit="exit" whileHover="expand">
          <motion.div className="absolute inset-0 z-10 block size-full bg-zinc-950/40 transition duration-500 group-hover/card:bg-zinc-950/30" />
          <motion.div variants={variants} transition={{ duration: 0.2, ease: 'easeOut' }} className="relative size-full bg-zinc-50 dark:bg-zinc-950">
            <Image
              src={preview.src}
              alt={title}
              width="600"
              height="600"
              style={{ viewTransitionName: `project-${slug}-image` }}
              className="aspect-square size-full object-cover object-center"
            />
          </motion.div>
          <motion.button variants={buttonVariants} title={t('view-project')} className="absolute right-5 top-5 z-10 size-10 rounded-md bg-emerald-700/50">
            <Link href={`/projects/${slug}`} className="center size-full">
              <span className="sr-only">
                {t('view-project')}
              </span>
              <SharpArrowOutwardIcon className="size-6 text-zinc-50" />
            </Link>
          </motion.button>
          <motion.div variants={textVariants} transition={{ duration: 0.5, ease: 'easeOut' }} className="absolute bottom-4 left-4 z-40 text-zinc-50">
            <Image
              src={icon}
              alt={title}
              width="40"
              height="40"
              className="mb-2 rounded-full"
            />
            <Link href={`/projects/${slug}`}>
              <h3 className="text-lg text-zinc-100" style={{ viewTransitionName: `project-${slug}-title` }}>{title}</h3>
            </Link>
            <p className="text-sm text-zinc-200">{description}</p>
            <ul className="mt-2 flex flex-wrap gap-2 duration-300 ease-out">
              {tags.map((tag) => (
                <li key={tag} style={{ fontSize: '0.7rem' }} className="pointer-events-none rounded-full border border-emerald-600/50 bg-emerald-800/50 px-2 py-1 text-emerald-200">{tag}</li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}
