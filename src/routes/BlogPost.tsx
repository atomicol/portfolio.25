import { CalendarIcon, ClockIcon } from "@radix-ui/react-icons";
import type { MDXComponents } from "mdx/types";
import { useSyncExternalStore } from "react";
import { formatPostDate, personal, postPath, posts } from "../portfolio";
import NotFound from "./NotFound";
import type { Route } from "./+types/BlogPost";

export function meta({ params }: Route.MetaArgs) {
  const post = posts.find(({ slug }) => slug === params.slug);
  if (!post) return [{ title: "Post not found" }, { name: "robots", content: "noindex" }];

  return [
    { title: `${post.title} - ${personal.fullName}` },
    { name: "description", content: post.excerpt },
    { property: "og:type", content: "article" },
    { property: "og:title", content: post.title },
    { property: "og:description", content: post.excerpt },
    { property: "article:published_time", content: post.date },
    ...post.tags.map((tag) => ({ property: "article:tag", content: tag })),
  ];
}

const mdxComponents: MDXComponents = {
  ul: (props) => <ul className="list-disc list-inside mb-4 space-y-2" {...props} />,
  ol: (props) => <ol className="list-decimal list-inside mb-4 space-y-2" {...props} />,
  li: (props) => <li className="ml-4" {...props} />,
  blockquote: (props) => (
    <blockquote className="border-l-4 border-primary pl-4 py-2 mb-4 italic" {...props} />
  ),
  code: (props) => {
    const { className } = props;
    const isInline = !className;

    if (isInline) {
      return <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono" {...props} />;
    }

    return <code className={`${className} bg-muted text-foreground`} {...props} />;
  },
  pre: (props) => <pre className="bg-muted p-4 rounded-lg overflow-x-auto mb-4" {...props} />,
  a: (props) => (
    <a className="hover:underline" target="_blank" rel="noopener noreferrer" {...props} />
  ),
  hr: (props) => <hr className="my-8 border-border" {...props} />,
  table: (props) => (
    <div className="overflow-x-auto mb-4">
      <table className="min-w-full divide-y divide-border" {...props} />
    </div>
  ),
  th: (props) => <th className="px-4 py-2 bg-muted text-left font-sans font-semibold" {...props} />,
  td: (props) => <td className="px-4 py-2 border-t border-border" {...props} />,
};

const configuredOrigin = import.meta.env.VITE_SITE_URL || "";
const subscribeToOrigin = () => () => {};
const getOrigin = () => configuredOrigin || window.location.origin;
const getPrerenderedOrigin = () => configuredOrigin;

export default function BlogPost({ params }: Route.ComponentProps) {
  const origin = useSyncExternalStore(subscribeToOrigin, getOrigin, getPrerenderedOrigin);

  const post = posts.find(({ slug }) => slug === params.slug);
  if (!post) return <NotFound />;

  const { Content } = post;
  const url = `${origin.replace(/\/$/, "")}${postPath(post.slug)}`;
  const shareUrl = encodeURIComponent(url);

  return (
    <div className="mx-auto max-w-2xl">
      <article>
        <header className="mb-8">
          {post.featured && (
            <span className="tag inline-block mb-4 bg-primary text-primary-foreground px-3 py-1 rounded-md">
              Featured Post
            </span>
          )}
          <h1 className="mb-4">{post.title}</h1>

          <div className="metadata mb-6 flex flex-wrap items-center gap-x-4 gap-y-1">
            <div className="flex items-center gap-2">
              <CalendarIcon className="h-4 w-4" />
              <time dateTime={post.date}>{formatPostDate(post.date)}</time>
            </div>
            <div className="flex items-center gap-2">
              <ClockIcon className="h-4 w-4" />
              <span>{post.readTime}</span>
            </div>
          </div>

          <div className="flex gap-2 flex-wrap mb-8">
            {post.tags.map((tag) => (
              <span key={tag} className="tag px-3 py-1 rounded-md">
                #{tag}
              </span>
            ))}
          </div>
        </header>

        <div className="prose max-w-none">
          <Content components={mdxComponents} />
        </div>

        <footer className="mt-12 pt-8 border-t border-border font-sans text-label">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <p className="mb-2 text-muted-foreground">Written by</p>
              <p className="font-semibold">Keven Hernandez</p>
            </div>
            {origin && (
              <div className="flex gap-4">
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${shareUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Share on Twitter
                </a>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Share on LinkedIn
                </a>
              </div>
            )}
          </div>
        </footer>
      </article>
    </div>
  );
}
