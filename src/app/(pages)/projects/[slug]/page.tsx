import { notFound } from 'next/navigation'

import { Image, Link, Mdx } from '@/components/atoms'
import { Avatar, AvatarFallback, AvatarImage, BackLink } from '@/components/molecules'
import { PAGES } from '@/constants'
import { getAllProjects, getProject } from '@/features/projects/services'
import { format } from '@/utils/date'
import { getMetadata } from '@/utils/metadata'

export function generateStaticParams() {
  const { items: projects } = getAllProjects({ itemsPerPage: 100 }) // Adjust limit based on expected maximum projects
  return projects.map(({ slug }) => ({ slug }))
}

type ProjectPageProps = NextPageProps<{ slug: string }>

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug } = await params
  const project = getProject({ slug })

  if (!slug || !project) {
    return getMetadata({
      type: 'website',
      path: '/404',
      title: 'PageNot Found',
      description: 'This page could not be found.',
      keywords: ['404', 'not found']
    })
  }

  return getMetadata({
    type: 'website',
    path: project.slug,
    imageUrl: project.preview.src,
    title: project.title,
    description: project.description
  })
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params
  const project = getProject({ slug })

  if (!slug || !project) {
    notFound()
  }

  const { title, preview } = project

  return (
    <div>
      <BackLink href={PAGES.PROJECTS} title="Back to projects" className="mb-10" />
      <header className="flex flex-col items-center">
        <Image
          src={preview.src}
          alt={title}
          width={500}
          height={350}
          blurDataURL={preview.blurDataURL}
          style={{ viewTransitionName: `project-${slug}-image` }}
          className="object-cover object-center aspect-video w-4/5 rounded-lg mb-10"
        />
        <h6 className="text-sm mb-5 font-mono">{format(project.createdAt)}</h6>
        <h1 className="text-4xl font-bold mb-5" style={{ viewTransitionName: `project-${slug}-title` }}>{project.title}</h1>
        <p className="mb-5 text-sm">{project.description}</p>
        <ul className="flex gap-x-5">
          {project.contributors.map(({ name, role, avatarUrl, profileUrl }) => (
            <li key={name} className="flex gap-2 items-center" title={`${name} worked on this project as a ${role}`}>
              <Avatar className="size-8">
                <AvatarImage src={avatarUrl} />
                <AvatarFallback className="pointer-events-none select-none font-medium text-sm">
                  {name.split(' ').map((_) => _[0]?.toUpperCase()).join('')}
                </AvatarFallback>
              </Avatar>
              {profileUrl ? (<Link href={profileUrl} className="text-sm font-medium underline">{name}</Link>) : (<span className="text-sm font-medium">{name}</span>)}
            </li>
          ))}
        </ul>
      </header>
      <hr className="mb-14 mt-7" />
      <div className="mdx max-w-4xl mx-auto">
        <Mdx code={project.code} />
      </div>
    </div>
  )
}
