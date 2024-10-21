import { format } from 'date-fns'

import { Button, Image, Link } from '@/components/atoms'
import { BriefcaseIcon } from '@/components/icons'
import { EXPERIENCES } from '@/constants'
import { cx } from '@/utils/cx'

type ExperiencesProps = React.HTMLAttributes<HTMLDivElement>

export function Experiences({ className, ...props }: ExperiencesProps) {
  return (
    <div className={cx('rounded-2xl border border-zinc-100 p-6 dark:border-zinc-700/40 dark:bg-zinc-800/10', className)} {...props}>
      <h2 className="mb-6 flex text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        <BriefcaseIcon className="size-6 flex-none" />
        <span className="ml-3">Work Experiences</span>
      </h2>
      <ol className="mb-6 space-y-4">
        {EXPERIENCES.map(({ company, end, logoUrl, start, title }) => (
          <li key={company + title} className="flex gap-4">
            <div className="relative mt-1 flex size-10 flex-none items-center justify-center rounded-full shadow-md shadow-zinc-800/5 ring-1 ring-zinc-900/5 dark:border dark:border-zinc-700/50 dark:bg-zinc-800 dark:ring-0">
              <Image src={logoUrl} alt={`${company} logo`} className="size-7" width={40} height={40} unoptimized />
            </div>
            <dl className="flex flex-auto flex-wrap gap-x-2">
              <dt className="sr-only">Company</dt>
              <dd className="w-full flex-none text-sm font-medium text-zinc-900 dark:text-zinc-100">{company}</dd>
              <dt className="sr-only">Role</dt>
              <dd className="text-xs text-zinc-500 dark:text-zinc-400">{title}</dd>
              <dt className="sr-only">Date</dt>
              {/* TODO: This is ugly, find a better way to format the aria-label */}
              <dd
                className="ml-auto text-xs text-zinc-500 dark:text-zinc-400"
                title={`${end === 'present' ? 'I\'m currently working' : 'I worked'} at ${company} as a ${title} ${end === 'present' ? 'since' : 'from'} ${start}
                ${end === 'present' ? '' : `to ${end}`}
                `}
                aria-label={`${end === 'present' ? 'I\'m currently working' : 'I worked'} at ${company} as a ${title} ${end === 'present' ? 'since' : 'from'} ${start}
                ${end === 'present' ? '' : `to ${end}`}
                `}
              >
                <time dateTime={start}>{format(start, 'MMM yyyy')}</time>
                <span aria-hidden="true">&nbsp;—&nbsp;</span>
                <time dateTime={end}>{end === 'present' ? 'Present' : format(end, 'MMM yyyy')}</time>
              </dd>
            </dl>
          </li>
        ))}
      </ol>
      <Button variant="secondary" className="w-full transition-colors" asChild>
        <Link title="Download my resume" href="/pdfs/WILFRIED_AGO_EN_RESUME.pdf" download>
          Download resume
        </Link>
      </Button>
    </div>
  )
}
