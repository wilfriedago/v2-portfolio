import { Projects } from '@/components/organisms'
import { PAGES } from '@/constants'
import { getMetadata } from '@/utils/metadata'

export const metadata = getMetadata({
  type: 'website',
  path: PAGES.BLOG,
  title: 'Projects',
  description: 'Things I’ve made trying to put my dent in the universe.',
  keywords: ['projects']
})

export default function ProjectsPage() {
  return (
    <>
      <header className="max-w-4xl space-y-8">
        <h1>Things I’ve made trying to put my dent in the universe.</h1>
        <p>I’ve worked on tons of little projects over the years but these are the ones that I’m most proud of. Many of them are open-source, so if you see something that piques your interest, check out the code and contribute if you have ideas for how it can be improved.</p>
      </header>
      <div className="mx-auto flex max-w-xl justify-between gap-20 lg:max-w-none">
        <Projects />
      </div>
    </>
  )
}
