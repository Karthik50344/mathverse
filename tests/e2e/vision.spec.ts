/* SPDX-License-Identifier: MIT */
import { expect, test } from "@playwright/test";

const modes = ["protanopia", "deuteranopia", "tritanopia", "achromatopsia"] as const;

test("colour-vision screenshots", async ({ page }) => {
  const session = await page.context().newCDPSession(page);
  for (const scheme of ["dark", "light"] as const) {
    await page.emulateMedia({ colorScheme: scheme });
    await page.goto("/");
    await expect(page.locator("h1")).toBeVisible();
    for (const type of modes) {
      await session.send("Emulation.setEmulatedVisionDeficiency", { type });
      await page.screenshot({ path: `vision-check/${scheme}-${type}.png` });
    }
  }
});
