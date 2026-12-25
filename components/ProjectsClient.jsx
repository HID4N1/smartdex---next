'use client'

import { useState } from 'react'
import { getProjects } from '../services/projectService'
import { projectGroups } from '../data/projectMedia'
import ProjectCard from './ProjectCard'

export default function ProjectsClient() {
  const [activeKey, setActiveKey] = useState('all')
  const projects = getProjects()
  const filters = [
    { key: 'all', label: 'Tous', items: projects },
    ...projectGroups.map((group) => ({
      ...group,
      items: projects.filter((project) => group.types.includes(project.type)),
    })),
  ].filter(({ items }) => items.length > 0)
  const active = filters.find(({ key }) => key === activeKey) || filters[0]

  return (
    <>
      <div className="project-filters" role="group" aria-label="Filtrer les réalisations">
        {filters.map(({ key, label, items }) => (
          <button
            type="button"
            key={key}
            className="project-filter"
            aria-pressed={key === active.key}
            onClick={() => setActiveKey(key)}
          >
            {label} <span>{items.length}</span>
          </button>
        ))}
      </div>
      <p className="visually-hidden" role="status">
        {active.items.length} {active.items.length > 1 ? 'projets affichés' : 'projet affiché'}
      </p>
      <div className="project-grid">
        {active.items.map((project, index) => (
          <ProjectCard project={project} key={project.id} priority={index < 2} />
        ))}
      </div>
    </>
  )
}
