import { useTranslations } from 'next-intl'

import { PAGES } from '~/constants'
import { ProjectCard } from '~/modules/projects/components'
import { getAllProjects } from '~/modules/projects/services'
import { getMetadata } from '~/utils/metadata'

export async function generateMetadata({ params, searchParams }: NextPageProps) {
  return getMetadata({
    type: 'website',
    pathname: PAGES.PROJECTS,
    title: 'Projects',
    description: 'Things I\'ve made trying to put my dent in the universe.',
    keywords: ['projects'],
    params,
    searchParams
  })
}

export default function ProjectsPage() {
  const t = useTranslations('pages.projects')

  const projects = getAllProjects()

  return (
    <section title="Projects" className="flex flex-col gap-y-10 sm:gap-y-20">
      <header className="max-w-4xl space-y-4 sm:space-y-8">
        <h1>
          {t('title')}
        </h1>
        <p>
          {t('description')}
        </p>
      </header>
      <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projects.items.map((project, i) => (
          <ProjectCard key={project.slug} project={project} className={i === 3 || i === 6 ? 'lg:col-span-2' : ''} />
        ))}
      </ul>
    </section>
  )
}
