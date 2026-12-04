import { personal as owner } from "../portfolio";
import { Link } from "react-router";
import { formatPostDate, posts, postPath } from "../portfolio";

const description = "Articles about software engineering, systems design, and technology.";

export function meta() {
  return [{ title: `Blog - ${owner.fullName}` }, { name: "description", content: description }];
}

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-8">
        <h1 className="mb-4">Blog</h1>
        <p>Thoughts and blogs</p>
      </div>

      <div className="flex flex-col gap-6">
        {posts.map((post) => (
          <article
            key={post.slug}
            className="group rounded-lg border border-border p-6 transition-all hover:bg-accent"
          >
            <Link to={postPath(post.slug)}>
              <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
                <h2 className="entry-title group-hover:text-primary transition-colors">
                  {post.title}
                </h2>
                {post.featured && (
                  <span className="tag bg-primary text-primary-foreground px-2 py-1 rounded-md">
                    Featured
                  </span>
                )}
              </div>

              <div className="metadata mb-4 flex flex-wrap items-center gap-x-3">
                <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                <span>•</span>
                <span>{post.readTime}</span>
              </div>

              <p className="mb-6">{post.excerpt}</p>

              <div className="flex gap-2 flex-wrap">
                {post.tags.map((tag) => (
                  <span key={tag} className="tag px-2 py-1 rounded-md">
                    #{tag}
                  </span>
                ))}
              </div>
            </Link>
          </article>
        ))}
      </div>

      {posts.length === 0 && (
        <div className="text-center py-12">
          <p>No blog posts yet. Check back soon!</p>
        </div>
      )}
    </div>
  );
}
