import { format } from 'date-fns'

import { Link } from '@/components/atoms'
import { BusinessCaseIcon, GraduationCapIcon } from '@/components/atoms/icons'
import { EXPERIENCES } from '@/constants'
import { cx } from '@/utils/cx'

type ExperiencesProps = React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>

export const Experiences = ({ className, ...props }: ExperiencesProps) => {
  return (
    <section id="experiences" className={cx('relative space-y-5', className)} {...props}>
      <header className="space-y-2.5">
        <h2>Experiences</h2>
        <p>
          I've had the opportunity to work with some amazing companies and learn from some of the best in the industry. Here's a summary of my work and education history.
        </p>
      </header>
      <div className="relative mx-auto flex max-w-3xl items-center divide-zinc-800">
        <div className="absolute left-4 hidden h-full w-0.5 bg-gradient-to-b from-emerald-600 to-transparent md:block" />
        <ul className="ml-0 divide-y pb-0 dark:divide-zinc-800 md:ml-16 md:pb-20">
          {EXPERIENCES.map((experience) => (
            <li key={experience.title} className="py-8 first:pt-0">
              <div>
                <div className="flex flex-col justify-between md:flex-row">
                  <h3 className="relative text-sm">
                    <div className="absolute left-[-72px] hidden size-12 items-center justify-center rounded-full border-2 border-emerald-600 bg-zinc-50 dark:bg-zinc-800 md:flex">
                      {experience.type === 'education' ? (<GraduationCapIcon className="size-6" />) : (<BusinessCaseIcon className="size-6" />)}
                    </div>
                    {experience.title}
                  </h3>
                  <Link href={experience.company.url} className="flex items-center gap-1">
                    <span className="text-sm font-medium text-emerald-600 dark:text-emerald-500">{experience.company.name}</span>
                  </Link>
                </div>
                <div className="relative flex w-full justify-between">
                  <p>
                    {experience.type === 'work' && (
                      <time className="text-sm" dateTime={experience.start.toISOString()}>
                        {`${format(experience.start, 'MMM yyyy')} - `}
                      </time>
                    )}
                    <time className="text-sm" dateTime={experience.end.toISOString()}>
                      {format(experience.end, 'MMM yyyy')}
                    </time>
                  </p>
                </div>
                <p className="text-sm">{experience.location}</p>
              </div>

              {
                experience.highlights.length > 0 && (
                  <ul className="mt-4 list-disc">
                    {experience.highlights.map((highlight) => (
                      <li key={highlight} className="ml-4">
                        <p className="text-sm">
                          {highlight}
                        </p>
                      </li>
                    ))}
                  </ul>
                )
              }
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
