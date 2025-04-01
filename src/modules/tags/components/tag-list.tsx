'use client'

import { useState } from 'react'

import type { Tag } from 'contents'
import { CheckIcon } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { parseAsArrayOf, parseAsString, useQueryState } from 'nuqs'

import { cx } from '~/utils/cx'

import { MAX_TAGS_PER_PAGE } from '../constants'
import { getAllTags, type GetAllTagsOptions } from '../services'

type TagListProps = React.DetailedHTMLProps<React.HTMLAttributes<HTMLUListElement>, HTMLUListElement>

const transitionProps = {
  type: 'spring',
  stiffness: 500,
  damping: 30,
  mass: 0.5
}

export function TagList({ className, ...props }: TagListProps) {
  const [options, setOptions] = useState<GetAllTagsOptions | undefined>()
  const { hasNextPage, items: tags } = getAllTags(options)
  const [tagsSelected, setTagsSelected] = useQueryState('tags', parseAsArrayOf(parseAsString).withDefault([]))

  const handleShowMoreTags = () => {
    setOptions((prevOptions) => ({ ...prevOptions, itemsPerPage: MAX_TAGS_PER_PAGE }))
  }

  // const filterArticles = useFilterArticles()

  const handleFilterArticles = async (tag: Tag['slug']) => {
    // filterArticles({ tags: [tag] })
    await setTagsSelected((prev) => prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag])
  }

  return (
    <ul className={cx('flex flex-wrap gap-2 rounded-2xl border border-zinc-200 p-5 dark:border-zinc-800/50 dark:bg-zinc-800/10', className)} {...props}>
      {tags.map((tag) => {
        const isTagSelected = tagsSelected.includes(tag.slug)

        return (
          <li key={`tag-list-${tag.slug}`}>
            <motion.button
              type="button"
              initial={false}
              title={`Show all articles related to ${tag.slug}`}
              // eslint-disable-next-line ts/no-misused-promises
              onClick={async () => handleFilterArticles(tag.slug)}
              transition={{ ...transitionProps, backgroundColor: { duration: 0.1 } }}
              animate={{ backgroundColor: isTagSelected ? 'oklch(0.696 0.17 162.48) / 30%, transparent' : 'rgba(39, 39, 42, 0.5)' }}
              whileHover={{ backgroundColor: isTagSelected ? 'oklch(0.696 0.17 162.48) / 30%, transparent' : 'rgba(39, 39, 42, 0.8)' }}
              whileTap={{ backgroundColor: isTagSelected ? '#1f1209' : 'rgba(39, 39, 42, 0.9)' }}
              className={cx(
                'inline-flex items-center px-4 py-2 rounded-xl text-base font-medium whitespace-nowrap overflow-hidden ring-1 ring-inset',
                isTagSelected ? 'text-emerald-500 ring-zinc-950/10' : 'text-zinc-400 ring-[hsla(0,0%,100%,0.06)]'
              )}
            >
              <motion.div
                className="relative flex items-center"
                transition={{ ease: [0.175, 0.885, 0.32, 1.275], duration: 0.3 }}
                animate={{ width: isTagSelected ? 'auto' : '100%', paddingRight: isTagSelected ? '1.5rem' : '0' }}
              >
                <span className="text-sm">{tag.slug}</span>
                <AnimatePresence>
                  {isTagSelected && (
                    <motion.span
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={transitionProps}
                      className="absolute right-0"
                    >
                      <div className="size-4 rounded-full bg-emerald-500 flex items-center justify-center">
                        <CheckIcon className="size-3 text-zinc-950" strokeWidth={1.5} />
                      </div>
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.div>
            </motion.button>
          </li>
        )
      })}

      {hasNextPage && (
        <li>
          <button type="button" title="Show more tags" onClick={handleShowMoreTags}>
            <span className="inline-flex items-center px-4 py-2 rounded-full text-base font-medium">...</span>
          </button>
        </li>
      )}
    </ul>
  )
}
