import { PAGES } from "@/shared/constants"
import { getMetadata } from "@/utils/metadata"
import { getUrl } from "@/utils/url"

export const metadata = getMetadata({
  url: getUrl(PAGES.BLOG),
  title: "Projects",
  description: "Things I’ve made trying to put my dent in the universe.",
  keywords: ["projects"]
})

export default function ProjectsPage() {
  return (
    <div>
      <h1>Projects</h1>
      {/* Add your content here */}
    </div>
  )
}
