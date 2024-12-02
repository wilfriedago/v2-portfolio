'use client'

import { useState } from 'react'

import { Link } from 'next-view-transitions'

import type { Tag } from 'contents'

import { MAX_TAGS_PER_PAGE } from '../constants'
import { getAllTags, type GetAllTagsOptions } from '../services'

import { TagBadge } from './tag-badge'

type TagListProps = {
  filteredTags?: Tag['slug'][]
}

export const TagList = ({ filteredTags }: TagListProps) => {
  const [options, setOptions] = useState<GetAllTagsOptions | undefined>()

  const { hasNextPage, items: tags } = getAllTags(options)

  const handleShowMoreTags = () => {
    setOptions((prevOptions) => ({ ...prevOptions, itemsPerPage: MAX_TAGS_PER_PAGE }))
  }

  return (
    <div className="flex flex-col gap-4">
      <h3 className="mx-4">Tags</h3>
      <ul className="flex flex-wrap gap-2 rounded-2xl border border-zinc-200 p-5 dark:border-zinc-800/50 dark:bg-zinc-800/10">
        {tags.map((tag) => (
          <li key={`tag-list-${tag.slug}`}>
            <Link title={`Show all articles related to ${tag.slug}`} href={`/tags/${tag.slug}`}>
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
