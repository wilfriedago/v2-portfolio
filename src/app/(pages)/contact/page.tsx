import { PAGES } from '@/constants'
import { getMetadata } from '@/utils/metadata'

export const metadata = getMetadata({
  type: 'website',
  path: PAGES.BLOG,
  title: 'Contact',
  description: 'Contact description',
  keywords: ['contact']
})

export default function ContactPage() {
  return (
    <div>
      <h1>Contact</h1>
      {/* Add your content here */}
    </div>
  )
}
