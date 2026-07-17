import { notFound } from 'next/navigation'
import { ViewTransition } from 'react'

import { Image, Link, Mdx } from '~/components/atoms'
import { Avatar, AvatarFallback, AvatarImage, BackLink } from '~/components/molecules'
import { PAGES } from '~/constants'
import { getAllProjects, getProject } from '~/modules/projects/services'
import { format } from '~/utils/date'
import { getMetadata } from '~/utils/metadata'

export function generateStaticParams() {
  const { items: projects } = getAllProjects({ itemsPerPage: 100 }) // Adjust limit based on expected maximum projects
  return projects.map(({ slug }) => ({ slug }))
}

type ProjectPageProps = NextPageProps<{ slug: string }>

export async function generateMetadata({ params, searchParams }: ProjectPageProps) {
  const { slug } = await params

  const project = getProject({ slug })

  if (!slug || !project) {
    return getMetadata({
      type: 'website',
      pathname: '/404',
      title: 'Project Not Found',
      description: 'Sorry, the project you are looking for does not exist.',
      keywords: ['404', 'not found']
    })
  }

  return getMetadata({
    type: 'website',
    pathname: project.slug,
    imageUrl: project.preview.src,
    title: project.title,
    description: project.description,
    params,
    searchParams
  })
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params

  const project = getProject({ slug })

  if (!slug || !project) {
    notFound()
  }

  return (
    <section className="flex flex-col gap-y-10 sm:gap-y-14">
      <BackLink href={PAGES.PROJECTS} title="Back to projects" />
      <header className="flex flex-col items-center gap-y-5 border-b border-zinc-300 pb-10 dark:border-zinc-700/50">
        <ViewTransition name={`project-${project.slug}-image`} share="shared-image">
          <Image
            src={project.preview.src}
            alt={project.title}
            width={500}
            height={350}
            blurDataURL={project.preview.blurDataURL}
            className="aspect-video w-8/12 rounded-lg object-cover object-center"
          />
        </ViewTransition>
        <span className="font-mono text-xs">
          {format(project.createdAt)}
        </span>
        <ViewTransition name={`project-${project.slug}-title`} share="shared-title">
          <h1 className="text-3xl font-bold sm:text-4xl">
            {project.title}
          </h1>
        </ViewTransition>
        <p className="text-center text-sm">
          {project.description}
        </p>
        <ul className="flex gap-x-5">
          {project.contributors.map((contributor) => (
            <li key={contributor.name} className="flex items-center gap-2" title={`${contributor.name} worked on this project as a ${contributor.role}`}>
              <Avatar className="size-8">
                <AvatarImage src={contributor.avatarUrl} alt="" />
                <AvatarFallback className="pointer-events-none text-sm font-medium select-none">
                  {contributor.name.split(' ').map((word) => word[0]?.toUpperCase()).join('')}
                </AvatarFallback>
              </Avatar>
              {contributor.profileUrl
                ? (
                    <Link href={contributor.profileUrl} className="text-sm font-medium underline">
                      {contributor.name}
                    </Link>
                  )
                : (
                    <span className="text-sm font-medium">
                      {contributor.name}
                    </span>
                  )}
            </li>
          ))}
        </ul>
      </header>
      <main className="mdx mx-auto max-w-4xl">
        <Mdx code={project.code} />
      </main>
    </section>
  )
}
