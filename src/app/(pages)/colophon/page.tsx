import { PAGES } from '@/constants'
import { getMetadata } from '@/utils/metadata'

export const metadata = getMetadata({
  type: 'website',
  path: PAGES.BLOG,
  title: 'Colophon',
  description: 'Colophon description',
  keywords: ['colophon']
})

export default function ColophonPage() {
  return (
    <div>
      <h1>Colophon</h1>
      {/* Add your content here */}
    </div>
  )
}
