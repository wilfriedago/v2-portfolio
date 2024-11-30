import type { Article } from 'contents'

import { Link } from '@/components/atoms'

type TableOfContentProps = React.HTMLAttributes<HTMLElement> & {
  title?: string
  headings: Article['toc']
}

const defaultProps: TableOfContentProps = {
  title: 'On this page',
  headings: []
}

export const TableOfContent = ({ headings, title, ...props }: TableOfContentProps) => {
  return (
    <nav aria-label={title ?? defaultProps.title} {...props}>
      <h3 className="mb-4 pl-4 text-sm font-semibold leading-6">{title ?? defaultProps.title}</h3>
      <ol className="list-decimal space-y-2.5 pl-8 text-sm">
        {headings.map((heading) => (
          <li key={heading.url}>
            <Link href={heading.url} className="block w-fit font-medium">
              {heading.title}
            </Link>

            {heading.items.length > 0 && (
              <ul className="ml-4 list-disc space-y-2.5">
                {heading.items.map((subHeading) => (
                  <li key={subHeading.url}>
                    <Link href={subHeading.url} className="group flex w-fit items-start">
                      {subHeading.title}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
