import { Link } from '@/components/atoms'
import { ArrowLeftIcon } from '@/components/atoms/icons'
import { PAGES } from '@/constants'

export default function ProjectNotFoundPage() {
  return (
    <>
      <header className="flex flex-col gap-y-4">
        <Link href={PAGES.PROJECTS} className="w-fit flex justify-center">
          <ArrowLeftIcon className="size-6" />
          <span className="text-sm">Back to projects</span>
        </Link>
        <h1>The 404 Project</h1>
      </header>
      <main className="flex flex-col items-start justify-start md:flex-row md:items-center md:justify-center md:space-x-6">
        <p className="text-lg">Sorry, the project you are looking for does not exist.</p>
      </main>
    </>

  )
}
