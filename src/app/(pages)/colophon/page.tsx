import { PAGES } from '@/constants'
import { getMetadata } from '@/utils/metadata'
import { getUrl } from '@/utils/url'

export const metadata = getMetadata({
  type: 'website',
  description: 'Colophon description',
  keywords: ['colophon'],
  title: 'Colophon',
  url: getUrl(PAGES.BLOG)
})

export default function ColophonPage() {
  return (
    <div>
      <h1>Colophon</h1>
      {/* Add your content here */}
    </div>
  )
}
