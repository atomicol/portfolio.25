export function meta() {
  return [{ title: "Page not found" }, { name: "robots", content: "noindex" }];
}

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl">
      <h1>Page not found</h1>
    </div>
  );
}
