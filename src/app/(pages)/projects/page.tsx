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
    <div>
      <h1>Projects</h1>
      {/* Add your content here */}
    </div>
  )
}
