import { PAGES } from "@/shared/constants"
import { getMetadata } from "@/utils/metadata"
import { getUrl } from "@/utils/url"

export const metadata = getMetadata({
  url: getUrl(PAGES.BLOG),
  title: "Contact",
  description: "Contact description",
  keywords: ["contact"]
})

export default function ContactPage() {
  return (
    <div>
      <h1>Contact</h1>
      {/* Add your content here */}
    </div>
  )
}
