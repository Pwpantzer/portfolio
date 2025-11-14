import type { Project } from '@/data/projects';
import Link from 'next/link';

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card">
      <h3 className="text-lg font-semibold tracking-tight">{project.title}</h3>
      <p className="mt-2 text-gray-600">{project.description}</p>
      <ul className="mt-3 flex flex-wrap gap-2 text-xs text-gray-700">
        {project.tech.map((t) => (
          <li key={t} className="rounded-md bg-gray-100 px-2 py-1">
            {t}
          </li>
        ))}
      </ul>
      <div className="mt-4 flex gap-3">
        {project.link && (
          <Link href={project.link} className="link" target="_blank">
            Live
          </Link>
        )}
        {project.repo && (
          <Link href={project.repo} className="link" target="_blank">
            Code
          </Link>
        )}
      </div>
    </article>
  );
}
