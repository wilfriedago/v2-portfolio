'use client'

import { useState } from 'react'

import type { Tag } from 'contents'

import { useFilterArticles } from '@/features/articles/hooks'
import { cx } from '@/utils/cx'

import { MAX_TAGS_PER_PAGE } from '../constants'
import { getAllTags, type GetAllTagsOptions } from '../services'
import { TagBadge } from './tag-badge'

interface TagListProps extends React.DetailedHTMLProps<React.HTMLAttributes<HTMLUListElement>, HTMLUListElement> {}

export const TagList = ({ className, ...props }: TagListProps) => {
  const [options, setOptions] = useState<GetAllTagsOptions | undefined>()

  const { hasNextPage, items: tags } = getAllTags(options)

  const handleShowMoreTags = () => {
    setOptions((prevOptions) => ({ ...prevOptions, itemsPerPage: MAX_TAGS_PER_PAGE }))
  }

  const filterArticles = useFilterArticles()

  const handleFilterArticles = (tag: Tag['slug']) => {
    filterArticles({ tags: [tag] })
  }

  return (
    <ul className={cx('flex flex-wrap gap-2 rounded-2xl border border-zinc-200 p-5 dark:border-zinc-800/50 dark:bg-zinc-800/10', className)} {...props}>
      {tags.map((tag) => (
        <li key={`tag-list-${tag.slug}`}>
          <button type="button" title={`Show all articles related to ${tag.slug}`} onClick={() => handleFilterArticles(tag.slug)}>
            <TagBadge>
              {tag.slug}
            </TagBadge>
          </button>
        </li>
      ))}

      {hasNextPage && (
        <li>
          <button type="button" title="Show more tags" onClick={handleShowMoreTags}>
            <TagBadge>...</TagBadge>
          </button>
        </li>
      )}
    </ul>
  )
}
