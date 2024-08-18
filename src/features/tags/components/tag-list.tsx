"use client"

import type { Tag } from "contents"
import { useEffect, useState } from "react"

import { useSearchParams } from "@/hooks"

import { MAX_TAGS_PER_PAGE } from "../constants"
import { getAllTags, type GetAllTagsOptions } from "../services"
import { TagBadge } from "./tag-badge"

type TagListProps = {
  filteredTags?: Tag["slug"][]
}

export const TagList = ({ filteredTags }: TagListProps) => {
  const [options, setOptions] = useState<GetAllTagsOptions>()

  const { items: tags, hasNextPage, totalItems } = getAllTags(options)
  const { updateSearchParams, deleteSearchParams } = useSearchParams()

  useEffect(() => {
    if (!filteredTags?.length) deleteSearchParams("tags")
  }, [filteredTags, deleteSearchParams])

  const toggleTag = (tag: string) => {
    if (filteredTags?.includes(tag)) {
      updateSearchParams(
        "tags",
        filteredTags.filter((filteredTag) => filteredTag !== tag)
      )
    } else {
      updateSearchParams("tags", [...(filteredTags ?? []), tag])
    }
  }

  const handleShowMoreTags = () => {
    setOptions({ itemsPerPage: MAX_TAGS_PER_PAGE })
  }

  return (
    <div className="flex flex-col gap-4">
      <h2 className="mx-4 text-2xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100">Tags</h2>
      {totalItems > 0 ? (
        <ul className="flex flex-wrap gap-2 rounded-xl border border-zinc-100 p-5 dark:border-zinc-700/40 dark:bg-zinc-800/10">
          {tags.map((tag) => (
            <li key={`tag-list-${tag.slug}`}>
              <button type="button" title={`Show all articles related to ${tag.slug}`} onClick={() => toggleTag(tag.slug)}>
                <TagBadge selected={filteredTags?.includes(tag.slug)}>{tag.slug}</TagBadge>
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
      ) : (
        <p className="mx-4 text-zinc-600 dark:text-zinc-400">No tags found</p>
      )}
    </div>
  )
}
