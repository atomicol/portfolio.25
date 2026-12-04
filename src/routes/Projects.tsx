import { personal as owner } from "../portfolio";
import personalInfo from "../../data/personal-info.json";

export function meta() {
  return [
    { title: `Projects - ${owner.fullName}` },
    { name: "description", content: "Software engineering projects by Keven Hernandez." },
  ];
}

export default function ProjectsPage() {
  const { projects } = personalInfo;

  const projectsByCategory = projects.reduce(
    (acc, project) => {
      if (!acc[project.category]) {
        acc[project.category] = [];
      }
      acc[project.category].push(project);
      return acc;
    },
    {} as Record<string, typeof projects>,
  );

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-start justify-center">
      <h1 className="mb-4">Projects</h1>
      <p className="mb-8">
        A collection of projects I&apos;ve built to explore different technologies
      </p>

      <div className="w-full space-y-12">
        {Object.entries(projectsByCategory).map(([category, categoryProjects]) => (
          <div key={category}>
            <h2 className="section-heading">{category}</h2>
            <div className="grid gap-4 md:grid-cols-1">
              {categoryProjects.map((project) => (
                <a
                  key={project.id}
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-lg border border-border p-6 transition-all hover:bg-accent"
                >
                  <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
                    <h3 className="group-hover:text-primary transition-colors">{project.title}</h3>
                    {project.status !== "completed" && (
                      <span className="tag px-2 py-1 rounded-md capitalize">{project.status}</span>
                    )}
                  </div>
                  <p className="mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="tag px-2 py-1 rounded-md">
                        {tech}
                      </span>
                    ))}
                  </div>
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
