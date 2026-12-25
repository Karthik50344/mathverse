/* SPDX-License-Identifier: MIT */
import { expect, test } from "@playwright/test";

test("no outside requests, and only the theme is stored", async ({ page, context, baseURL }) => {
  const origin = new URL(baseURL!).origin;
  const outside: string[] = [];
  context.on("request", (request) => {
    const url = new URL(request.url());
    if (url.protocol !== "data:" && url.origin !== origin) outside.push(url.href);
  });
  for (const path of ["/", "/explore", "/about", "/privacy", "/accessibility", "/credits"]) {
    await page.goto(path);
    await expect(page.locator("h1")).toBeVisible();
    await page.waitForLoadState("networkidle");
  }
  await page.locator("select").selectOption("dark");
  const stored = await page.evaluate(async () => ({
    local: Object.keys(localStorage),
    session: Object.keys(sessionStorage),
    databases: (await indexedDB.databases()).length,
  }));
  expect(outside).toEqual([]);
  expect(await context.cookies()).toEqual([]);
  expect(stored).toEqual({ local: ["mathverse.theme"], session: [], databases: 0 });
});
