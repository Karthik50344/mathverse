/* SPDX-License-Identifier: MIT */
export const routes = {
  "/": "Home",
  "/explore": "Explore",
  "/about": "About",
  "/privacy": "Privacy",
  "/accessibility": "Accessibility",
  "/credits": "Credits and Licensing",
} as const;

export type Path = keyof typeof routes;

export function matchPath(pathname: string): Path | null {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return Object.hasOwn(routes, clean) ? (clean as Path) : null;
}
