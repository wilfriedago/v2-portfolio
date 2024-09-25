'use client'

import { useState } from 'react'

import { Link } from '@/components/atoms'

import type { Tag } from 'contents'

import { MAX_TAGS_PER_PAGE } from '../constants'
import { getAllTags, type GetAllTagsOptions } from '../services'

import { TagBadge } from './tag-badge'

type TagListProps = {
  filteredTags?: Tag['slug'][]
}

export function TagList({ filteredTags }: TagListProps) {
  const [options, setOptions] = useState<GetAllTagsOptions>({})

  const { hasNextPage, items: tags } = getAllTags(options)

  const handleShowMoreTags = () => {
    setOptions((prevOptions) => ({ ...prevOptions, itemsPerPage: MAX_TAGS_PER_PAGE }))
  }

  return (
    <div className="flex flex-col gap-4">
      <h2 className="mx-4 text-2xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100">Tags</h2>
      <ul className="flex flex-wrap gap-2 rounded-xl border border-zinc-100 p-5 dark:border-zinc-700/40 dark:bg-zinc-800/10">
        {tags.map((tag) => (
          <li key={`tag-list-${tag.slug}`}>
            <Link title={`Show all articles related to ${tag.slug}`} href={`/tag/${tag.slug}`}>
              <TagBadge selected={filteredTags?.includes(tag.slug)}>{tag.slug}</TagBadge>
            </Link>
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
    </div>
  )
}
