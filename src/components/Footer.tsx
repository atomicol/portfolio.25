import { GitHubLogoIcon, LinkedInLogoIcon } from "@radix-ui/react-icons";
import { XIcon } from "./XIcon";
import { contact, meta, personal } from "../portfolio";

const currentYear = new Date().getUTCFullYear();

export function Footer() {
  return (
    <footer className="metadata mt-8 border-t border-border">
      <div className="mx-auto max-w-2xl px-4 py-6 md:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <p className="text-muted-foreground">
              © {currentYear} {personal.fullName}. All rights reserved.
            </p>
            <span className="hidden text-muted-foreground sm:inline" aria-hidden="true">
              ·
            </span>
            <p className="text-muted-foreground">{meta.copyright}</p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={contact.links.twitter.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X (formerly Twitter)"
              className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-primary"
            >
              <XIcon width={20} height={20} />
            </a>
            <a
              href={contact.links.github.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-primary"
            >
              <GitHubLogoIcon width={20} height={20} />
            </a>
            <a
              href={contact.links.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-primary"
            >
              <LinkedInLogoIcon width={20} height={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
