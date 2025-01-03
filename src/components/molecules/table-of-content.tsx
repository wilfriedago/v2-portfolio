'use client'

import { useEffect, useState } from 'react'

import type { Article } from 'contents'

import { cx } from '@/utils/cx'

import { Link } from '../atoms'

type TableOfContentProps = React.HTMLAttributes<HTMLElement> & {
  title?: string
  headings: Article['toc']
}

const defaultProps: TableOfContentProps = {
  title: 'On this page',
  headings: []
}

export const TableOfContent = ({ headings, title, className, ...props }: TableOfContentProps) => {
  const [activeId, setActiveId] = useState('')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      {
        rootMargin: '-100px 0px -66%',
        threshold: 1.0
      }
    )

    // Observe all headings
    const headingElements = document.querySelectorAll('h1[id], h2[id], h3[id], h4[id], h5[id], h6[id]')
    headingElements.forEach((element) => observer.observe(element))

    return () => {
      headingElements.forEach((element) => observer.unobserve(element))
    }
  }, [])

  return (
    <nav aria-label={title ?? defaultProps.title} className={className} {...props}>
      <h3 className="mb-4 pl-4 text-sm font-semibold leading-6">{title ?? defaultProps.title}</h3>
      <ol className="list-decimal space-y-2.5 pl-8 text-sm">
        {headings.map((heading) => {
          const isActive = activeId === heading.url.slice(1) // Remove # from the url
          return (
            <li key={heading.url}>
              <Link
                href={heading.url}
                className={cx(
                  'block w-fit font-medium transition-colors duration-200',
                  isActive ? 'text-emerald-500 dark:text-emerald-400' : 'hover:text-emerald-500 dark:hover:text-emerald-400'
                )}
              >
                {heading.title}
              </Link>

              {heading.items.length > 0 && (
                <ul className="ml-4 list-disc space-y-2.5">
                  {heading.items.map((subHeading) => {
                    const isSubActive = activeId === subHeading.url.slice(1)
                    return (
                      <li key={subHeading.url}>
                        <Link
                          href={subHeading.url}
                          className={cx(
                            'group flex w-fit items-start transition-colors duration-200',
                            isSubActive ? 'text-emerald-500 dark:text-emerald-400' : 'hover:text-emerald-500 dark:hover:text-emerald-400'
                          )}
                        >
                          {subHeading.title}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
