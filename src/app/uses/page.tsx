import { PAGES } from "@/shared/constants"
import { getMetadata } from "@/utils/metadata"
import { getUrl } from "@/utils/url"

export const metadata = getMetadata({
  url: getUrl(PAGES.BLOG),
  title: "Uses",
  description: "Software I use, gadgets I love, and other things I recommend.",
  keywords: ["uses"]
})

export default function UsesPage() {
  return (
    <div>
      <h1>Uses</h1>
      {/* Add your content here */}
    </div>
  )
}
