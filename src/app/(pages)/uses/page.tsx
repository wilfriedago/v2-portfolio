import { PAGES } from '@/constants'
import { getMetadata } from '@/utils/metadata'

export const metadata = getMetadata({
  type: 'website',
  path: PAGES.BLOG,
  title: 'Uses',
  description: 'Software I use, gadgets I love, and other things I recommend.',
  keywords: ['uses']
})

export default function UsesPage() {
  return (
    <div>
      <h1>Uses</h1>
      {/* Add your content here */}
    </div>
  )
}
