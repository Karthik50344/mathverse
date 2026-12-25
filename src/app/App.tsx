/* SPDX-License-Identifier: MIT */
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { matchPath, routes, type Path } from "./routes.ts";
import { pages } from "./pages.tsx";
import { applyTheme, readTheme, type Theme } from "./theme.ts";

export function App() {
  const [pathname, setPathname] = useState(location.pathname);
  const [theme, setTheme] = useState<Theme>(readTheme);
  const heading = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);
  const path = matchPath(pathname);
  const title = path ? routes[path] : "Page not found";

  useEffect(() => {
    const onPop = () => setPathname(location.pathname);
    addEventListener("popstate", onPop);
    return () => removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    document.title = `${title} · MATHVERSE`;
    // Move focus to the new page heading after navigation, not on first load.
    if (firstRender.current) firstRender.current = false;
    else heading.current?.focus();
  }, [pathname, title]);

  function go(event: MouseEvent<HTMLAnchorElement>, to: Path) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (to !== location.pathname) history.pushState(null, "", to);
    setPathname(to);
  }

  const link = (to: Path) => (
    <li key={to}>
      <a
        href={to}
        onClick={(e) => go(e, to)}
        aria-current={path === to ? "page" : undefined}
        className="inline-block min-h-11 content-center px-2 aria-[current=page]:font-bold"
      >
        {routes[to]}
      </a>
    </li>
  );

  const Page = path ? pages[path] : null;

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <header className="flex flex-wrap items-center gap-4 border-b border-line bg-surface px-4 py-2">
        <strong>MATHVERSE</strong>
        <nav aria-label="Main">
          <ul className="flex flex-wrap gap-2">{(["/", "/explore", "/about"] as const).map(link)}</ul>
        </nav>
        <label className="ml-auto flex items-center gap-2">
          Theme
          <select
            value={theme}
            className="min-h-11 rounded border border-control bg-surface px-2"
            onChange={(e) => {
              const t = e.target.value as Theme;
              setTheme(t);
              applyTheme(t);
            }}
          >
            <option value="system">System</option>
            <option value="dark">Dark</option>
            <option value="light">Light</option>
          </select>
        </label>
      </header>
      <main id="main" tabIndex={-1} className="mx-auto w-full max-w-[68ch] flex-1 px-4 py-8">
        <h1 ref={heading} tabIndex={-1} className="mb-4 text-3xl font-semibold">
          {title}
        </h1>
        <div className="space-y-4 text-lg leading-relaxed">
          {Page ? (
            <Page />
          ) : (
            <p>
              That address does not match a page.{" "}
              <a href="/" onClick={(e) => go(e, "/")}>
                Go to Home
              </a>
              .
            </p>
          )}
        </div>
      </main>
      <footer className="border-t border-line px-4 py-4">
        <ul className="flex flex-wrap gap-2">
          {(["/privacy", "/accessibility", "/credits"] as const).map(link)}
        </ul>
        <p>© 2026 Karthikeyan</p>
      </footer>
    </div>
  );
}
