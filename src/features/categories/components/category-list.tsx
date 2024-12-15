'use client'

import { getAllCategories } from '../services'

export interface CategoryListProps {
  title?: string
  description?: string
}

// TODO: Implement a store to manage the selected categories
export const CategoryList: React.FC<CategoryListProps> = ({ description, title }) => {
  const { items: categories } = getAllCategories({ page: 1 })

  return (
    <div className="flex flex-col gap-4">
      <h3 className="mx-4">{title ?? 'Categories'}</h3>
      {description && <p className="mx-4 text-base text-zinc-600 dark:text-zinc-400">{description}</p>}
      <ul className="flex flex-wrap gap-2 rounded-2xl border border-zinc-200 p-5 dark:border-zinc-800/50 dark:bg-zinc-800/10">
        {categories.map((category) => (
          <li key={category.slug} className="w-full">
            <button
              type="button"
              title={`View all articles related to ${category.name}`}
              className="flex w-full justify-between hover:text-emerald-600 dark:hover:text-emerald-400"
            >
              {category.name}
              <span>{`(${category.count})`}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
