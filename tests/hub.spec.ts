import { test, expect } from "@playwright/test";

test.describe("Larpees Central Hub", () => {
  test("home page loads cleanly with self-hosted assets and zero em dashes", async ({ page }) => {
    const consoleErrors: string[] = [];
    const externalFontRequests: string[] = [];

    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("request", (req) => {
      const url = req.url();
      if (url.includes("fonts.googleapis.com") || url.includes("fonts.gstatic.com")) {
        externalFontRequests.push(url);
      }
    });

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    await expect(page.getByRole("heading", { level: 1 })).toContainText("Open-source tools");
    await expect(
      page.getByText("The open-source corner for class projects, useful tools, and ideas that made it out of our group chat.")
    ).toBeVisible();

    const bodyText = await page.evaluate(() => document.body.innerText);
    expect(bodyText.includes("\u2014")).toBe(false);
    expect(externalFontRequests).toEqual([]);
    expect(consoleErrors).toEqual([]);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(overflow).toBe(false);
  });

  test("deliberate horizontal scroll snaps nearest project dead-center on desktop and mobile", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    const carouselBtn = page.getByRole("button", { name: "Carousel" });
    await expect(carouselBtn).toHaveAttribute("aria-pressed", "true");

    // Pause drift so we test deterministic deliberate scrolling
    const pauseBtn = page.getByRole("button", { name: /Pause continuous scroll/i });
    await pauseBtn.click();
    await expect(pauseBtn).toHaveAttribute("aria-pressed", "true");

    const assertCentered = async () => {
      const diff = await page.evaluate(() => {
        const list = document.getElementById("tool-list");
        const center = list?.querySelector(".tool-row.is-center");
        if (!list || !center) return 9999;
        const listRect = list.getBoundingClientRect();
        const cardRect = center.getBoundingClientRect();
        const listMid = listRect.left + listRect.width / 2;
        const cardMid = cardRect.left + cardRect.width / 2;
        return Math.abs(cardMid - listMid);
      });
      expect(diff).toBeLessThanOrEqual(6);
    };

    await assertCentered();

    // Simulate deliberate off-center horizontal scroll on desktop
    await page.evaluate(() => {
      const list = document.getElementById("tool-list");
      if (list) list.scrollLeft += 180;
    });
    await page.waitForTimeout(700);
    await assertCentered();

    // Step Next and verify centered settle
    await page.getByRole("button", { name: "Next project" }).click();
    await page.waitForTimeout(650);
    await assertCentered();

    // Mobile 320px check: zero overflow, unmasked centered card, buttons inside viewport
    await page.setViewportSize({ width: 320, height: 700 });
    await page.waitForTimeout(450);

    const mobileOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(mobileOverflow).toBe(false);

    await page.evaluate(() => {
      const list = document.getElementById("tool-list");
      if (list) list.scrollLeft += 140;
    });
    await page.waitForTimeout(700);
    await assertCentered();

    const mobileGeometry = await page.evaluate(() => {
      const vp = document.getElementById("carousel-viewport");
      const mask = vp ? getComputedStyle(vp).maskImage : "";
      const center = document.querySelector("#tool-list .tool-row.is-center");
      const btn = center?.querySelector(".btn-primary");
      const rect = btn?.getBoundingClientRect();
      return {
        mask,
        btnLeft: rect ? rect.left : -1,
        btnRight: rect ? rect.right : 9999,
      };
    });
    expect(mobileGeometry.mask).toBe("none");
    expect(mobileGeometry.btnLeft).toBeGreaterThanOrEqual(0);
    expect(mobileGeometry.btnRight).toBeLessThanOrEqual(320);
  });

  test("view switcher, category tabs, search filter, and clone accessibility work cleanly", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    // Clones must be hidden from assistive tech and keyboard tab order
    const cloneAudit = await page.evaluate(() => {
      const clones = Array.from(document.querySelectorAll('#tool-list [data-clone="true"]'));
      return {
        count: clones.length,
        allHidden: clones.every((c) => c.getAttribute("aria-hidden") === "true"),
        allLinksUntabbable: clones.every((c) =>
          Array.from(c.querySelectorAll("a, button")).every((el) => el.getAttribute("tabindex") === "-1")
        ),
      };
    });
    expect(cloneAudit.count).toBeGreaterThan(0);
    expect(cloneAudit.allHidden).toBe(true);
    expect(cloneAudit.allLinksUntabbable).toBe(true);

    // Switch to List view
    await page.getByRole("button", { name: "List" }).click();
    await expect(page.getByRole("button", { name: "List" })).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator('#tool-list [data-clone="true"]')).toHaveCount(0);

    // Switch back to Carousel and filter to Campus (1 item -> single centered, no clones)
    await page.getByRole("button", { name: "Carousel" }).click();
    await page.getByRole("button", { name: "Campus" }).click();
    await expect(page.locator('#tool-list [data-clone="true"]')).toHaveCount(0);
    await expect(page.locator("#tool-list .tool-row")).toHaveCount(1);
    await expect(page.locator("#tool-list .tool-row")).toContainText("Localiento");

    // Search unmatched query -> empty state
    const search = page.getByRole("searchbox", { name: /Filter Larpees tools/i });
    await search.fill("zzzz-no-match");
    await expect(page.getByText("No published tools match that filter.")).toBeVisible();
  });

  test("reduced motion disables continuous drift", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    const before = await page.evaluate(() => document.getElementById("tool-list")?.scrollLeft ?? 0);
    await page.waitForTimeout(450);
    const after = await page.evaluate(() => document.getElementById("tool-list")?.scrollLeft ?? 0);
    expect(Math.abs(after - before)).toBeLessThanOrEqual(1);
  });

  test("legal routes /terms/ and /privacy/ export cleanly and preserve privacy commitments", async ({ page }) => {
    const externalFontRequests: string[] = [];
    page.on("request", (req) => {
      const url = req.url();
      if (url.includes("fonts.googleapis.com") || url.includes("fonts.gstatic.com")) {
        externalFontRequests.push(url);
      }
    });

    await page.goto("/");
    await page.getByRole("link", { name: "Terms of use" }).click();
    await expect(page).toHaveURL(/\/terms\/?$/);
    await expect(page.getByRole("heading", { level: 1, name: "Terms of use" })).toBeVisible();
    expect((await page.evaluate(() => document.body.innerText)).includes("\u2014")).toBe(false);

    await page.getByRole("link", { name: "Privacy notice" }).first().click();
    await expect(page).toHaveURL(/\/privacy\/?$/);
    await expect(page.getByRole("heading", { level: 1, name: "Privacy notice" })).toBeVisible();
    await expect(page.getByRole("link", { name: "jeraldabihaypascual@gmail.com" })).toBeVisible();
    await expect(page.locator('a[href*="privacy.gov.ph"]')).toBeVisible();
    await expect(page.locator('a[href*="docs.github.com"]')).toHaveCount(2);
    expect((await page.evaluate(() => document.body.innerText)).includes("\u2014")).toBe(false);
    expect(externalFontRequests).toEqual([]);
  });
});
