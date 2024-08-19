import { PAGES } from "@/shared/constants"
import { getMetadata } from "@/utils/metadata"
import { getUrl } from "@/utils/url"

export const metadata = getMetadata({
  url: getUrl(PAGES.BLOG),
  title: "Colophon",
  description: "Colophon description",
  keywords: ["colophon"]
})

export default function ColophonPage() {
  return (
    <div>
      <h1>Colophon</h1>
      {/* Add your content here */}
    </div>
  )
}
