import { getAllProjects } from '../services'

import { ProjectCard } from './project-card'

// type ProjectGridProps = {
//   projects: Project[]
// }

export const ProjectGrid = () => {
  const projects = getAllProjects()

  return (
    <ul className="grid gap-4 grid-cols-1 md:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3">
      {projects.items.map((project, i) => (
        <ProjectCard key={project.slug} project={project} className={i === 3 || i === 6 ? 'lg:col-span-2' : ''} />
      ))}
    </ul>
  )
}
