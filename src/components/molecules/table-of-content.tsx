import { Link } from "@/components/atoms"

type Heading = {
  title: string
  url: string
  items: Heading[]
}

type TableOfContentProps = React.HTMLAttributes<HTMLElement> & {
  title?: string
  headings: Heading[]
}

const defaultProps: TableOfContentProps = {
  title: "On this page",
  headings: []
}

export const TableOfContent = ({ title, headings, ...props }: Readonly<TableOfContentProps>) => {
  return (
    <nav role="navigation" aria-label={title ?? defaultProps.title} {...props}>
      <h5 className="mb-4 pl-4 text-sm font-semibold leading-6 text-zinc-900 dark:text-zinc-100">{title ?? defaultProps.title}</h5>
      <ol className="list-decimal pl-8 text-sm text-zinc-700 dark:text-zinc-400">
        {headings.map((heading) => (
          <li key={heading.url}>
            <Link href={heading.url} className="block py-1 font-medium hocus:text-zinc-900 dark:text-zinc-400 dark:hocus:text-emerald-500">
              {heading.title}
            </Link>

            {heading.items.length > 0 && (
              <ul className="ml-4 list-disc">
                {heading.items.map((subHeading) => (
                  <li key={subHeading.url}>
                    <Link
                      href={subHeading.url}
                      className="group flex items-start py-1 hocus:text-zinc-900 dark:text-zinc-400 dark:hocus:text-emerald-500">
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
