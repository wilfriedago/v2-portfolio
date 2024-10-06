import { PAGES } from '@/constants'
import { getMetadata } from '@/utils/metadata'
import { getUrl } from '@/utils/url'

export const metadata = getMetadata({
  type: 'website',
  description: 'Things I’ve made trying to put my dent in the universe.',
  keywords: ['projects'],
  title: 'Projects',
  url: getUrl(PAGES.BLOG)
})

export default function ProjectsPage() {
  return (
    <div>
      <h1>Projects</h1>
      {/* Add your content here */}
    </div>
  )
}
