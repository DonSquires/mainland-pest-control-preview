import { test, expect } from "@playwright/test";

test("pinned contact banner keeps enquiry and phone side by side at every width", async ({
  page,
}) => {
  for (const width of [360, 390, 640, 768, 900, 1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/services/trapping-and-monitoring");
    const call = page.locator(".header-contact .quick-call");
    const enquiry = page.getByRole("link", {
      name: "Send an enquiry",
      exact: true,
    });
    await expect(call).toBeVisible();
    await expect(enquiry).toBeVisible();
    await expect(call).toHaveAttribute("href", "tel:+64275306230");
    await expect(enquiry).toHaveAttribute("href", "/#enquiry-form");
    const phoneBox = (await call.boundingBox())!;
    const buttonBox = (await enquiry.boundingBox())!;
    expect(Math.abs(phoneBox.y - buttonBox.y)).toBeLessThanOrEqual(2);
    expect(phoneBox.x + phoneBox.width).toBeLessThanOrEqual(buttonBox.x);
    expect(Math.min(phoneBox.height, buttonBox.height)).toBeGreaterThanOrEqual(
      44,
    );
    expect(buttonBox.x + buttonBox.width).toBeLessThanOrEqual(width);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBeTruthy();
    await page.evaluate(() => window.scrollTo(0, 1400));
    await expect
      .poll(async () =>
        Math.round((await page.locator(".site-header").boundingBox())!.y),
      )
      .toBe(0);
    await expect(enquiry).toBeInViewport();
    await expect(call).toBeInViewport();
  }
});

test("enquiry banner reaches the actual form from home and service pages without sending", async ({
  page,
}) => {
  const writes: string[] = [];
  page.on("request", (request) => {
    if (["POST", "PUT", "PATCH"].includes(request.method()))
      writes.push(request.url());
  });
  for (const width of [360, 768, 1280]) {
    await page.setViewportSize({ width, height: 844 });
    for (const path of [
      "/",
      "/services",
      "/services/managed-hunting-and-permits",
    ]) {
      await page.goto(path);
      const enquiry = page.getByRole("link", {
        name: "Send an enquiry",
        exact: true,
      });
      if (width === 360) {
        await page.getByRole("button", { name: "Open menu" }).click();
      }
      await enquiry.click();
      await expect(page).toHaveURL(/\/#enquiry-form$/);
      await expect(page.locator("#enquiry-form form")).toBeVisible();
      await expect(
        page.getByRole("textbox", { name: "Name *", exact: true }),
      ).toBeVisible();
      await expect
        .poll(async () => {
          const target = (await page.locator("#enquiry-form").boundingBox())!;
          const header = (await page.locator(".site-header").boundingBox())!;
          const offset = Math.round(target.y - (header.y + header.height));
          return `${path} at ${width}px: ${offset >= 0 && offset <= 100 ? "aligned" : `offset ${offset}`}`;
        })
        .toBe(`${path} at ${width}px: aligned`);
      if (width === 360)
        await expect(
          page.getByRole("button", { name: "Open menu" }),
        ).toBeVisible();
    }
  }
  expect(writes).toEqual([]);
});

test("enquiry banner works with keyboard navigation", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab"); // Skip link
  await page.keyboard.press("Tab"); // Phone
  await expect(page.locator(".quick-call")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Send an enquiry", exact: true }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#enquiry-form")).toBeFocused();
});
