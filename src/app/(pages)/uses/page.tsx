import { PAGES } from '@/constants'
import { getMetadata } from '@/utils/metadata'
import { getUrl } from '@/utils/url'

export const metadata = getMetadata({
  type: 'website',
  description: 'Software I use, gadgets I love, and other things I recommend.',
  keywords: ['uses'],
  title: 'Uses',
  url: getUrl(PAGES.BLOG)
})

export default function UsesPage() {
  return (
    <div>
      <h1>Uses</h1>
      {/* Add your content here */}
    </div>
  )
}
