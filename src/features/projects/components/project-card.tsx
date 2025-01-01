import type { Project } from 'contents'
import { useTranslations } from 'next-intl'

import { Image, Link } from '@/components/atoms'
import { SharpArrowOutwardIcon } from '@/components/atoms/icons'
import { cx } from '@/utils/cx'

type ProjectCardProps = React.DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement> & {
  project: Project
}

export const ProjectCard = ({ project, className, ...props }: ProjectCardProps) => {
  const t = useTranslations('component.features.projects')

  const { title, description, icon, preview, tags, slug } = project

  return (
    <div className={cx('group/card relative h-60 min-h-60 overflow-hidden rounded-lg bg-transparent md:h-80', className)} {...props}>
      <div className="relative size-full">
        <Image
          src={preview.src}
          alt={title}
          width="600"
          height="600"
          style={{ viewTransitionName: `project-${slug}-image` }}
          className="size-full object-cover object-left transition-transform duration-300 ease-out group-hocus/card:scale-105 group-hocus/card:blur-sm"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black opacity-80 transition-opacity duration-300" />
        <button type="button" title={t('view-project')} className="absolute right-5 top-5 z-10 size-10 scale-0 rounded-md bg-emerald-700/50 text-emerald-200 transition-transform duration-300 ease-out group-hocus/card:scale-110">
          <Link href={`/projects/${slug}`} className="center size-full">
            <span className="sr-only">
              {t('view-project')}
            </span>
            <SharpArrowOutwardIcon className="size-6 text-zinc-50" />
          </Link>
        </button>
        <div className="absolute bottom-4 left-4 transition-transform duration-300 ease-out group-hocus/card:-translate-y-5">
          <Image
            src={icon}
            alt={title}
            width="40"
            height="40"
            className="mb-2 rounded-full"
          />
          <Link href={`/projects/${slug}`}>
            <h3 className="text-lg text-zinc-100" style={{ viewTransitionName: `project-${slug}-title` }}>
              {title}
            </h3>
          </Link>
          <p className="text-sm text-zinc-200">{description}</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <li key={tag} style={{ fontSize: '0.7rem' }} className="pointer-events-none rounded-full border border-emerald-600/50 bg-emerald-800/50 px-2 py-1 text-emerald-200">
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
