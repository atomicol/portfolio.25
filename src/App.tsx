import { Cross2Icon, HamburgerMenuIcon } from "@radix-ui/react-icons";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router";
import portrait from "./assets/navbar-portrait.jpg";
import { Footer } from "./components/Footer";
import { personal } from "./portfolio";
import styles from "./App.module.css";

const navigation = [
  { label: "Projects", to: "/projects" },
  { label: "Blog", to: "/blog" },
  { label: "About Me", to: "/about" },
];

function subscribeToScroll(onScroll: () => void) {
  window.addEventListener("scroll", onScroll, { passive: true });
  return () => window.removeEventListener("scroll", onScroll);
}

const isCompact = () => window.scrollY > 50;
const initialCompact = () => false;

export default function App({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const main = useRef<HTMLElement>(null);
  const previousPath = useRef(pathname);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const compact = useSyncExternalStore(subscribeToScroll, isCompact, initialCompact);

  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    main.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <div className={styles.shell}>
      <a className={styles.skip} href="#main">
        Skip to content
      </a>
      <header
        className={styles.header}
        data-compact={compact}
        data-menu-open={menuOpen}
        onKeyDown={(event) => {
          if (event.key !== "Escape" || !menuOpen) return;
          setMenuOpen(false);
          menuButton.current?.focus();
        }}
      >
        <div className={styles.headerInner}>
          <Link to="/" className={styles.brand} onClick={() => setMenuOpen(false)}>
            {personal.fullName}
          </Link>
          <Link
            to="/"
            className={styles.avatar}
            aria-label={`${personal.fullName} home`}
            onClick={() => setMenuOpen(false)}
          >
            <img src={portrait} width={314} height={552} alt="" />
          </Link>
          <button
            ref={menuButton}
            className={styles.menuButton}
            type="button"
            aria-controls="main-navigation"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <Cross2Icon aria-hidden="true" />
            ) : (
              <HamburgerMenuIcon aria-hidden="true" />
            )}
          </button>
          <nav id="main-navigation" className={styles.nav} aria-label="Main navigation">
            {navigation.map(({ label, to }) => (
              <NavLink key={to} to={to} end={to === "/"} onClick={() => setMenuOpen(false)}>
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main
        ref={main}
        className="container flex-1 px-4 pt-4 md:px-8 md:pt-6"
        id="main"
        tabIndex={-1}
      >
        {children}
      </main>
      <Footer />
    </div>
  );
}
