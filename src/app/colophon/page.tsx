import { PAGES } from '@/shared/constants'
import { getMetadata } from '@/utils/metadata'
import { getURL } from '@/utils/url'

export const metadata = getMetadata({
  description: 'Colophon description',
  keywords: ['colophon'],
  title: 'Colophon',
  url: getURL(PAGES.BLOG)
})

export default function ColophonPage() {
  return (
    <div>
      <h1>Colophon</h1>
      {/* Add your content here */}
    </div>
  )
}
