"use client"

import { getAllCategories } from "../services"

export interface CategoryListProps {
  title?: string
  description?: string
}

// TODO: Implement a store to manage the selected categories
export const CategoryList: React.FC<CategoryListProps> = ({ title, description }) => {
  // const [page, _setPage] = useState(1)
  const { items: categories } = getAllCategories({ page: 1 })

  // const { categories: filteredCategories, toggleCategory } = useFiltersStore((state) => state)

  const handleToggleCategory = (_slug: string) => {
    // toggleCategory(slug)
  }

  return (
    <div className="flex flex-col gap-4">
      <h2 className="mx-4 text-2xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100">{title ?? "Categories"}</h2>
      {description && <p className="mx-4 text-base text-zinc-600 dark:text-zinc-400">{description}</p>}
      <ul className="flex flex-wrap gap-x-2 gap-y-4 rounded-xl border border-zinc-100 p-5 dark:border-zinc-700/40 dark:bg-zinc-800/10">
        {categories.map((category) => (
          <li key={category.slug} className="w-full">
            <button
              type="button"
              onClick={() => handleToggleCategory(category.slug)}
              title={`View all articles related to ${category.name}`}
              className="flex w-full justify-between hover:text-emerald-600 dark:hover:text-emerald-400">
              {category.name}
              <span>{`(${category.count})`}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
