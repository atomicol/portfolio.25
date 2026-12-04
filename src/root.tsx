import "@fontsource-variable/lora";
import "@fontsource-variable/lora/wght-italic.css";
import "@fontsource-variable/open-sans";
import type { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/react";
import { Links, Meta, Outlet, Scripts, ScrollRestoration, useLocation } from "react-router";
import App from "./App";
import "./index.css";

export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();

  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body className="antialiased">
        {children}
        <ScrollRestoration />
        <Scripts />
        {import.meta.env.PROD && <Analytics route={pathname} />}
      </body>
    </html>
  );
}

export default function Root() {
  return (
    <App>
      <Outlet />
    </App>
  );
}
