import type { Project } from 'contents'
import { useTranslations } from 'next-intl'
import { ViewTransition } from 'react'

import { Image, Link } from '~/components/atoms'
import { SharpArrowOutwardIcon } from '~/components/atoms/icons'
import { Tag } from '~/modules/tags/components'
import { cx } from '~/utils/cx'

type ProjectCardProps = React.DetailedHTMLProps<React.LiHTMLAttributes<HTMLLIElement>, HTMLLIElement> & {
  project: Project
}

export function ProjectCard({ project, className, ...props }: ProjectCardProps) {
  const t = useTranslations('components.features.projects')

  const { title, description, iconUrl, preview, tags, slug } = project

  return (
    <li className={cx('group/card relative h-60 min-h-60 overflow-hidden rounded-md bg-transparent md:h-80', className)} {...props}>
      <div className="relative size-full">
        <ViewTransition name={`project-${slug}-image`} share="shared-image">
          <Image
            src={preview.src}
            alt={title}
            placeholder="blur"
            blurDataURL={preview.blurDataURL}
            width={preview.width}
            height={preview.height}
            className="size-full object-cover transition-transform duration-300 ease-out group-hocus/card:scale-105 group-hocus/card:blur-sm"
          />
        </ViewTransition>
        <div className="absolute inset-0 bg-linear-to-b from-black/20 to-black opacity-80 transition-opacity duration-300" />
        <button type="button" title={t('view-project')} className="absolute top-5 right-5 z-10 size-10 scale-0 rounded-md bg-emerald-700/50 text-emerald-200 transition-transform duration-300 ease-out group-hocus/card:scale-110">
          <Link href={`/projects/${slug}`} className="center size-full">
            <span className="sr-only">
              {t('view-project')}
            </span>
            <SharpArrowOutwardIcon className="size-6 text-zinc-50" />
          </Link>
        </button>
        <div className="absolute bottom-4 left-4 transition-transform duration-300 ease-out group-hocus/card:-translate-y-5">
          <Image src={iconUrl} alt={title} width="40" height="40" className="mb-2 rounded-full" />
          <ViewTransition name={`project-${slug}-title`} share="shared-title">
            <Link href={`/projects/${slug}`}>
              <h2 className="text-lg font-medium text-zinc-100">
                {title}
              </h2>
            </Link>
          </ViewTransition>
          <p className="text-sm text-zinc-200">
            {description}
          </p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Tag key={tag} className="bg-emerald-500/20 text-emerald-400 dark:bg-emerald-500/30 dark:text-emerald-500">
                {tag}
              </Tag>
            ))}
          </ul>
        </div>
      </div>
    </li>
  )
}
