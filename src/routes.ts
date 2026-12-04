import { index, route, type RouteConfig } from "@react-router/dev/routes";

export default [
  index("routes/Home.tsx"),
  route("about", "routes/About.tsx"),
  route("projects", "routes/Projects.tsx"),
  route("blog", "routes/Blog.tsx"),
  route("blog/:slug", "routes/BlogPost.tsx"),
  route("*", "routes/NotFound.tsx"),
] satisfies RouteConfig;
