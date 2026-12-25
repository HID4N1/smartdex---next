import Image from 'next/image'
import Link from 'next/link'
import { getProjectImage, getTypeLabel } from '../data/projectMedia'
import './Projects.css'

export default function ProjectCard({ project, title = project.name, headingLevel: Heading = 'h2', priority = false }) {
  const image = getProjectImage(project)

  return (
    <Link href={`/projects/${project.id}`} className="project-card">
      <div className="project-card-media">
        {image && (
          <Image
            src={image}
            alt={project.imageAlt || `Interface du projet ${project.name}`}
            fill
            priority={priority}
            sizes="(max-width: 767px) 100vw, 50vw"
          />
        )}
      </div>
      <div className="project-card-heading">
        <Heading>{title}</Heading>
        <span>{getTypeLabel(project.type)}</span>
      </div>
      <p>{project.description}</p>
    </Link>
  )
}
