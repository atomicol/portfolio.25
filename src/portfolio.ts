import type { MDXProps } from "mdx/types";
import type { ComponentType } from "react";
import personalInfo from "../data/personal-info.json";

interface PostFrontmatter {
  title: string;
  date: string;
  excerpt: string;
  tags?: string[];
  featured?: boolean;
  readTime: string;
}

interface PostModule {
  default: ComponentType<MDXProps>;
  frontmatter: PostFrontmatter;
}

export const { personal, contact, projects, experience, skills, achievements, meta } = personalInfo;

export const siteTitle = `${personal.fullName} - ${personal.title}`;
export const siteDescription =
  "Software Engineer specializing in scalable and distributed systems. Army National Guard Avionic Mechanic.";

export const posts = Object.entries(
  import.meta.glob<PostModule>("../content/blog/blogs/*.mdx", { eager: true }),
)
  .map(([path, { default: Content, frontmatter }]) => ({
    ...frontmatter,
    slug: path.slice(path.lastIndexOf("/") + 1, -4),
    tags: frontmatter.tags ?? [],
    Content,
  }))
  .sort((a, b) => Date.parse(b.date) - Date.parse(a.date));

export function postPath(slug: string) {
  return `/blog/${encodeURIComponent(slug)}`;
}

const postDateFormatter = new Intl.DateTimeFormat("en-US", {
  dateStyle: "long",
  timeZone: "UTC",
});

export function formatPostDate(date: string) {
  return postDateFormatter.format(new Date(date));
}
