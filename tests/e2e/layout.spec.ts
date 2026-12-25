/* SPDX-License-Identifier: MIT */
import { expect, test } from "@playwright/test";

const paths = ["/", "/explore", "/about", "/privacy", "/accessibility", "/credits", "/missing"];

for (const [name, width, height] of [
  ["tablet", 768, 1024],
  ["desktop", 1440, 900],
] as const) {
  test(`pages fit at ${name} width`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    for (const path of paths) {
      await page.goto(path);
      await expect(page.locator("h1")).toBeVisible();
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow, path).toBeLessThanOrEqual(0);
    }
  });
}

test("nothing animates with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const path of paths) {
    await page.goto(path);
    await expect(page.locator("h1")).toBeVisible();
    const moving = await page.evaluate(
      () =>
        [...document.querySelectorAll("*")].filter((element) => {
          const style = getComputedStyle(element);
          return style.animationName !== "none" || parseFloat(style.transitionDuration) > 0;
        }).length + document.getAnimations().length,
    );
    expect(moving, path).toBe(0);
  }
});
