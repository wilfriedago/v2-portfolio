import { useTranslations } from 'next-intl'

import { Image, Link } from '~/components/atoms'
import { Avatar, AvatarFallback, AvatarImage, BackLink } from '~/components/molecules'
import { PAGES } from '~/constants'
import { format } from '~/utils/date'

export default function ProjectNotFoundPage() {
  const t = useTranslations('pages.projects.not-found')

  const contributors = [
    {
      name: 'John Doe',
      avatarUrl: 'https://avatars.dicebear.com/api/avataaars/john-doe.svg',
      role: 'Developer',
      profileUrl: 'https://example.com/john-doe'
    },
    {
      name: 'Jane Doe',
      avatarUrl: 'https://avatars.dicebear.com/api/avataaars/jane-doe.svg',
      role: 'Designer',
      profileUrl: 'https://example.com/jane-doe'
    }
  ]

  return (
    <>
      <BackLink href={PAGES.PROJECTS} title="Back to projects" className="mb-10" />
      <div className="flex flex-col items-center border-b border-zinc-200/10 pb-10">
        <Image src="/illustrations/404-error-cat.svg" alt="404 Error Cat" width={500} height={350} className="mb-10 aspect-video w-4/5 rounded-lg" />
        <span className="mb-5 font-mono text-xs">
          {format(new Date(0))}
        </span>
        <h1 className="mb-5 text-4xl font-bold">
          {t('title')}
        </h1>
        <p className="mb-5 text-sm">
          {t('description')}
        </p>
        <ul className="flex gap-x-5">
          {contributors.map((contributor) => (
            <li key={contributor.name} className="flex items-center gap-2" title={`${contributor.name} worked on this project as a ${contributor.role}`}>
              <Avatar className="size-8">
                <AvatarImage src={contributor.avatarUrl} />
                <AvatarFallback className="pointer-events-none text-sm font-medium select-none">
                  {contributor.name.split(' ').map((c) => c[0]?.toUpperCase()).join('')}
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
      </div>
      <main className="flex flex-col items-start justify-start md:flex-row md:items-center md:justify-center md:space-x-6">
        <p className="text-lg">
          {t('suggestions')}
        </p>
      </main>
    </>

  )
}
