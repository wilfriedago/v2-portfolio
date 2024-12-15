'use client'

import { useFilterArticles } from '@/features/articles/hooks'
import { cx } from '@/utils/cx'

import { getAllCategories } from '../services'

export interface CategoryListProps extends React.DetailedHTMLProps<React.HTMLAttributes<HTMLUListElement>, HTMLUListElement> {}

// TODO: Implement a store to manage the selected categories
export const CategoryList = ({ className, ...props }: CategoryListProps) => {
  const { items: categories } = getAllCategories({ page: 1 })

  const filterArticles = useFilterArticles()

  const handleFilterArticles = (category: string) => {
    filterArticles({ categories: [category] })
  }

  return (
    <ul className={cx('flex flex-wrap gap-2 rounded-2xl border border-zinc-200 p-5 dark:border-zinc-800/50 dark:bg-zinc-800/10', className)} {...props}>
      {categories.map((category) => (
        <li key={category.slug} className="w-full">
          <button
            type="button"
            title={`View all articles related to ${category.name}`}
            onClick={() => handleFilterArticles(category.slug)}
            className="flex w-full justify-between hover:text-emerald-600 dark:hover:text-emerald-400"
          >
            {category.name}
            <span>{`(${category.count})`}</span>
          </button>
        </li>
      ))}
    </ul>
  )
}
