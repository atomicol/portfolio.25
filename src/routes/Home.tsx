import { GitHubLogoIcon, LinkedInLogoIcon } from "@radix-ui/react-icons";
import { Link } from "react-router";
import { XIcon } from "../components/XIcon";
import {
  contact,
  personal,
  postPath,
  posts,
  projects,
  siteDescription,
  siteTitle,
} from "../portfolio";

export function meta() {
  return [
    { title: siteTitle },
    { name: "description", content: siteDescription },
    { name: "author", content: personal.fullName },
    { property: "og:title", content: siteTitle },
    { property: "og:description", content: siteDescription },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "twitter:creator", content: `@${contact.links.twitter.username}` },
  ];
}

const featuredProjects = projects.slice(0, 2);
const recentPosts = posts.slice(0, 2);

const socialLinks = [
  { label: "X (formerly Twitter)", href: contact.links.twitter.url, Icon: XIcon },
  { label: "GitHub", href: contact.links.github.url, Icon: GitHubLogoIcon },
  { label: "LinkedIn", href: contact.links.linkedin.url, Icon: LinkedInLogoIcon },
];

export default function Home() {
  return (
    <div className="mx-auto max-w-2xl">
      <header>
        <h1 className="mb-2">Hey, I&apos;m {personal.firstName}</h1>
        <p className="metadata mb-4">{personal.currentRole}</p>
        <p>{personal.bio}</p>

        <div className="my-6 flex items-center justify-center gap-4">
          {socialLinks.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="grid size-11 place-items-center rounded-md text-muted-foreground transition-colors hover:text-primary"
            >
              <Icon width={28} height={28} aria-hidden="true" />
            </a>
          ))}
        </div>
      </header>

      <section className="mt-8">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4">
          <h2 className="section-heading">Featured Projects</h2>
          <Link to="/projects" className="metadata hover:text-primary">
            View all projects
          </Link>
        </div>
        <div className="grid gap-3">
          {featuredProjects.map((project) => (
            <a
              key={project.id}
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="group rounded-lg border border-border p-4 transition-colors hover:bg-accent"
            >
              <h3 className="mb-2 group-hover:text-primary">{project.title}</h3>
              <p className="mb-3">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.technologies.slice(0, 3).map((technology) => (
                  <span key={technology} className="tag rounded-md px-2 py-1">
                    {technology}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </section>

      {recentPosts.length > 0 && (
        <section className="mt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
            <h2 className="section-heading">Recent Posts</h2>
            <Link to="/blog" className="metadata hover:text-primary">
              View all posts
            </Link>
          </div>
          <div className="grid gap-3">
            {recentPosts.map((post) => (
              <Link
                key={post.slug}
                to={postPath(post.slug)}
                className="group rounded-lg border border-border p-4 transition-colors hover:bg-accent"
              >
                <h3 className="mb-2 group-hover:text-primary">{post.title}</h3>
                <p className="metadata mb-3">{post.readTime}</p>
                <p className="mb-3">{post.excerpt}</p>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span key={tag} className="tag rounded-md px-2 py-1">
                      #{tag}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
