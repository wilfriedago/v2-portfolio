import type { Metadata } from 'next'

import { format } from 'date-fns'
import { useTranslations } from 'next-intl'

import { Image, Link } from '~/components/atoms'
import { BriefcaseIcon } from '~/components/atoms/icons'
import { FlipWords } from '~/components/molecules'
import { CodingActivity, GithubActivity, MusicActivity } from '~/components/organisms'
import { EXPERIENCES, METADATA, PAGES, SKILLS, SOCIAL_LINKS } from '~/constants'
import { getMetadata } from '~/utils/metadata'

export async function generateMetadata({ params, searchParams }: NextPageProps): Promise<Metadata> {
  return getMetadata({
    type: 'profile',
    title: 'About',
    pathname: PAGES.ABOUT,
    description: 'Learn more about the author, their skills, experiences, and activities.',
    keywords: ['bio', 'biography', 'information', 'about', 'career'],
    params,
    searchParams
  })
}

export default function AboutPage() {
  const t = useTranslations('pages.about')

  return (
    <div className="grid grid-cols-1 gap-x-5 gap-y-10 sm:gap-y-20 lg:grid-cols-2 lg:grid-rows-[auto_1fr]">
      <figure className="flex flex-col items-center pl-0 lg:pl-28">
        <Image
          className="block aspect-square rotate-0 rounded-2xl object-cover grayscale transition-all duration-500 sm:mb-5 lg:rotate-3 hocus:grayscale-0 lg:hocus:rotate-0"
          src={METADATA.author.avatarUrl}
          alt={METADATA.author.name}
          height={400}
          width={400}
          loading="eager"
        />
        <figcaption className="pr-0 text-xs italic lg:self-end lg:pr-20">
          {t('avatar-caption')}
        </figcaption>
      </figure>

      <div className="flex flex-col gap-y-16 lg:order-first lg:row-span-2">
        <section id="about" className="space-y-5">
          <header>
            <h1 className="mt-0 mb-10 lg:mt-20">
              {t('title')}
              <FlipWords words={[t('flipWords.0'), t('flipWords.1'), t('flipWords.2'), t('flipWords.3'), t('flipWords.4')]} />
            </h1>
          </header>
          <div className="space-y-5">
            <p>
              {t('description.0')}
            </p>
            <p>
              {t('description.1')}
            </p>
            <p>
              {t('description.2')}
            </p>
          </div>
        </section>

        <section id="skills" className="relative space-y-5">
          <header className="space-y-2.5">
            <h2>
              {t('skills.title')}
            </h2>
            <p>
              {t('skills.description')}
            </p>
          </header>
          <ul className="flex flex-wrap items-center gap-2.5">
            {SKILLS.map((skill) => (
              <li key={skill.name} className="block">
                <span className="flex min-h-9 cursor-default items-center gap-1.5 rounded-md border border-zinc-400/50 py-1.5 pr-3.5 pl-3 font-medium transition-colors hocus:bg-emerald-500/10">
                  <skill.icon className="size-4" />
                  <span className="text-sm dark:text-zinc-200">
                    {skill.name}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section id="experiences" className="relative space-y-5">
          <header className="space-y-2.5">
            <h2>
              {t('experiences.title')}
            </h2>
            <p>
              {t('experiences.description')}
            </p>
          </header>

          <div className="relative mx-auto flex max-w-3xl items-center divide-zinc-800">
            <div className="absolute left-3.75 hidden h-full w-0.75 bg-linear-to-b from-emerald-600 to-transparent md:block" />
            <ul className="ml-0 divide-y pb-0 md:ml-16 md:pb-20 dark:divide-zinc-800">
              {EXPERIENCES.map((experience) => (
                <li key={experience.title} className="py-6 first:pt-0 sm:py-8">
                  <div>
                    <div className="flex flex-col justify-between md:flex-row">
                      <h3 className="relative text-sm">
                        <div className="absolute left-[-72px] hidden size-12 items-center justify-center rounded-full border-2 border-emerald-600 bg-zinc-50 md:flex dark:bg-zinc-800">
                          <BriefcaseIcon className="size-6" />
                        </div>
                        {experience.title}
                      </h3>
                      <Link href={experience.company.url} className="flex items-center gap-1 text-sm font-medium">
                        {experience.company.name}
                      </Link>
                    </div>
                    <div className="relative flex w-full justify-between">
                      <p>
                        <time className="text-sm" dateTime={experience.start.toISOString()}>
                          {`${format(experience.start, 'MMM yyyy')} - `}
                        </time>
                        <time className="text-sm" dateTime={experience.end.toISOString()}>
                          {format(experience.end, 'MMM yyyy')}
                        </time>
                      </p>
                    </div>
                    <p className="text-sm">
                      {experience.location}
                    </p>
                  </div>
                  {experience.highlights && (
                    <ul className="mt-4 list-disc">
                      {experience.highlights.map((highlight) => (
                        <li key={highlight} className="ml-4">
                          <p className="text-sm">
                            {highlight}
                          </p>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      <div className="flex flex-col gap-y-16 p-0 lg:pl-20">
        <section id="socials" className="relative space-y-5 lg:order-last lg:self-end lg:pr-10">
          <ul className="flex flex-col gap-y-5">
            {SOCIAL_LINKS.map((link) => (
              <li key={`about-social-link-${link.href}`}>
                <Link title={link.name} href={link.href} className="group flex w-fit gap-x-4 text-sm text-zinc-800 transition-colors dark:text-zinc-200 hocus:text-emerald-500 dark:hocus:text-emerald-500">
                  <link.icon className="size-6 fill-zinc-500 duration-0 group-hocus:fill-emerald-500 dark:group-hocus:fill-emerald-500" />
                  {link.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section id="activities" className="relative order-first space-y-5 lg:order-last">
          <header className="space-y-2.5 text-start lg:text-end">
            <h2>
              {t('activities.title')}
            </h2>
            <p>
              {t('activities.description')}
            </p>
          </header>

          <div className="flex flex-col gap-y-10">
            <div className="flex flex-col justify-end gap-y-5">
              <header className="flex flex-col gap-y-1.5">
                <strong>
                  {t('activities.music.title')}
                </strong>
                <p className="text-sm">
                  {t('activities.music.description')}
                </p>
              </header>

              <MusicActivity />
            </div>

            <div className="flex w-full flex-col gap-y-4">
              <header className="flex justify-between">
                <div className="flex flex-col gap-y-1.5">
                  <strong>
                    {t('activities.coding.apps.title')}
                  </strong>
                  <p className="text-sm">
                    {t('activities.coding.apps.description')}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-y-1.5">
                  <strong>
                    {t('activities.coding.languages.title')}
                  </strong>
                  <p className="text-end text-sm">
                    {t('activities.coding.languages.description')}
                  </p>
                </div>
              </header>

              <CodingActivity />
            </div>

            <div className="flex flex-col justify-end gap-y-5">
              <header className="flex flex-col gap-y-1.5">
                <strong>
                  {t('activities.github.title')}
                </strong>
                <p className="text-sm">
                  {t('activities.github.description')}
                </p>
              </header>

              <GithubActivity />
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
