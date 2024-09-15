import { PAGES } from '@/shared/constants'
import { getMetadata } from '@/utils/metadata'
import { getURL } from '@/utils/url'

export const metadata = getMetadata({
  description: 'Contact description',
  keywords: ['contact'],
  title: 'Contact',
  url: getURL(PAGES.BLOG)
})

export default function ContactPage() {
  return (
    <div>
      <h1>Contact</h1>
      {/* Add your content here */}
    </div>
  )
}
