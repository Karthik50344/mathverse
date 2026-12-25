/* SPDX-License-Identifier: MIT */
// Single source of colour tokens (DESIGN_SYSTEM.md 3.2). Run `pnpm tokens` after editing.
export const palette = {
  bg: ["#0B1220", "#F7F8FB"],
  surface: ["#111A2E", "#FFFFFF"],
  "surface-sunken": ["#080D18", "#EEF1F7"],
  "surface-charcoal": ["#171D2A", "#E4E8F0"],
  border: ["#2A3650", "#CBD3E1"],
  "border-control": ["#627292", "#74809A"],
  text: ["#E8ECF4", "#101828"],
  "text-secondary": ["#AEB9CD", "#38445A"],
  "text-muted": ["#8E9CB5", "#56627A"],
  "accent-blue": ["#6EA8FF", "#1F5FD1"],
  "accent-amber": ["#FFB454", "#A85200"],
  "accent-teal": ["#5FD3B0", "#0B7560"],
  "accent-violet": ["#B9A2FF", "#6A44C6"],
  danger: ["#FF8A8A", "#B42323"],
  focus: ["#9CC4FF", "#1F5FD1"],
  "on-accent": ["#0B1220", "#FFFFFF"],
  grid: ["#2A3650", "#CBD3E1"],
  axis: ["#7F8DA8", "#5B6780"],
} as const satisfies Record<string, readonly [dark: string, light: string]>;

export type ColorToken = keyof typeof palette;

export function renderTokensCss(): string {
  const block = (i: 0 | 1) =>
    Object.entries(palette)
      .map(([name, v]) => `  --mv-color-${name}: ${v[i]};`)
      .join("\n");
  return `/* GENERATED from src/design/tokens.ts. Do not edit. */
:root {
  color-scheme: dark;
${block(0)}
}
:root[data-theme="light"] {
  color-scheme: light;
${block(1)}
}
@media (prefers-color-scheme: light) {
  :root:not([data-theme]) {
    color-scheme: light;
${block(1).replace(/^/gm, "  ")}
  }
}
`;
}
