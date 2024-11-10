import Image from 'next/image'

import { LinkIcon } from 'lucide-react'

import { Link } from '@/components/atoms'
import { Card, CardDescription } from '@/components/molecules'
import { PROJECTS } from '@/constants'
import { cx } from '@/utils/cx'

type ProjectsProps = React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>

export function Projects({ className, ...props }: ProjectsProps) {
  return (
    <section className={cx('', className)} {...props}>
      <ul className="mx-auto grid grid-cols-1 gap-4 md:auto-rows-[20rem] md:grid-cols-3">
        {PROJECTS.map((project, index) => (
          <li key={project.title} className={cx('group/bento row-span-1 flex flex-col justify-between space-y-4 rounded-xl border border-transparent bg-white p-4 transition duration-200 hover:shadow-xl dark:border-white/[0.2] dark:bg-black dark:shadow-none', index % 3 === 0 && 'md:col-span-2')}>
            <Card className="transition duration-300 group-hover/bento:translate-x-2">
              <div className="relative z-10 flex size-12 items-center justify-center rounded-full bg-white shadow-md shadow-zinc-800/5 ring-1 ring-zinc-900/5 dark:border dark:border-zinc-700/50 dark:bg-zinc-800 dark:ring-0">
                <Image src={project.logo} alt="" className="size-8" width={32} height={32} unoptimized />
              </div>
              <h2 className="mt-6 text-base font-semibold">
                <Link href={project.link.href} className="">{project.title}</Link>
              </h2>
              <CardDescription>{project.description}</CardDescription>
              <p className="relative z-10 mt-6 flex items-center text-sm font-medium text-zinc-400 transition group-hocus:text-teal-500 dark:text-zinc-200">
                <LinkIcon className="size-3 flex-none" />
                <span className="ml-2">{project.link.label}</span>
              </p>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  )
}
