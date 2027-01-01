import { test, expect } from "@playwright/test";

test("poisoning method uses a restrained illustration in the matching frame", async ({
  page,
  request,
}) => {
  const asset = await request.get("/images/poisoning-programmes.svg");
  expect(asset.ok()).toBeTruthy();
  expect(asset.headers()["content-type"]).toContain("svg");
  await page.goto("/");
  const card = page
    .locator(".method-card")
    .filter({
      has: page.getByRole("heading", {
        name: "Poisoning Programmes",
        exact: true,
      }),
    });
  const image = card.locator("img");
  await expect(image).toHaveAttribute(
    "src",
    "/images/poisoning-programmes.svg",
  );
  await expect(image).toHaveAttribute(
    "alt",
    /Illustrative skull-and-crossbones/,
  );
  await expect(card).toContainText("consideration for non-target wildlife");
  await expect(card).toContainText("appropriate permissions");
  await expect(
    card.getByRole("link", { name: "Discuss this method" }),
  ).toHaveAttribute("href", "#contact");
  await image.scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      image.evaluate(
        (img: HTMLImageElement) => img.complete && img.naturalWidth > 0,
      ),
    )
    .toBeTruthy();
  for (const width of [360, 390, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    const bounds = (await image.boundingBox())!;
    expect(bounds.width / bounds.height).toBeCloseTo(5 / 3, 1);
    await expect(image).toHaveCSS("object-fit", "contain");
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBeTruthy();
  }
});
