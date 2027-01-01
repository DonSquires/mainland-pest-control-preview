import { test, expect } from "@playwright/test";
import { servicePages } from "../lib/service-pages";

const production = process.env.TEST_PRODUCTION === "1";
const origin = "https://mainlandpest.co.nz";

test("crawl controls and sitemap distinguish production from previews", async ({
  request,
}) => {
  const robots = await request.get("/robots.txt");
  expect(robots.ok()).toBeTruthy();
  const text = await robots.text();
  if (production) {
    expect(text).toContain("Allow: /");
    expect(text).not.toContain("Disallow: /");
    expect(text).toContain(`Sitemap: ${origin}/sitemap.xml`);
  } else {
    expect(text).toContain("Disallow: /");
    expect(robots.headers()["x-robots-tag"]).toContain("noindex");
  }
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBeTruthy();
  expect(sitemap.headers()["content-type"]).toContain("xml");
  const xml = await sitemap.text();
  const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
  expect(new Set(urls).size).toBe(11);
  expect(urls).toEqual([
    origin,
    `${origin}/services`,
    ...servicePages.map((service) => `${origin}/services/${service.slug}`),
  ]);
  expect(xml).not.toContain("vercel.app");
});

test("service directory links to nine unique server-rendered service pages", async ({
  page,
}) => {
  await page.goto("/services");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "The right approach.For your land.",
  );
  await expect(page.locator(".directory-card")).toHaveCount(
    servicePages.length,
  );
  const titles = new Set();
  for (const service of servicePages) {
    const response = await page.goto(`/services/${service.slug}`);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      service.title,
    );
    const title = await page.title();
    expect(titles.has(title)).toBeFalsy();
    titles.add(title);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `${origin}/services/${service.slug}`,
    );
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      service.description,
    );
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
      "content",
      `${origin}/services/${service.slug}`,
    );
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
      "content",
      "summary_large_image",
    );
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      production ? "index, follow" : "noindex, nofollow",
    );
    const schemas = await page
      .locator('script[type="application/ld+json"]')
      .evaluateAll((scripts) =>
        scripts.map((script) => JSON.parse(script.textContent!)),
      );
    expect(
      schemas.find((schema) => schema["@type"] === "Organization").telephone,
    ).toBe("+64275306230");
    expect(schemas.find((schema) => schema["@type"] === "Service").url).toBe(
      `${origin}/services/${service.slug}`,
    );
    expect(
      schemas.find((schema) => schema["@type"] === "BreadcrumbList")
        .itemListElement,
    ).toHaveLength(3);
    await expect(page.locator("form")).toHaveCount(0);
    await expect(
      page.locator('.service-contact a[href^="mailto:"]'),
    ).toHaveAttribute(
      "href",
      `mailto:ops@mainlandpest.co.nz?subject=${encodeURIComponent(`${service.title} enquiry`)}`,
    );
    await page.locator(".service-faq summary").first().click();
    await expect(page.locator(".service-faq details").first()).toHaveAttribute(
      "open",
      "",
    );
    for (const width of [360, 768, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBeTruthy();
    }
    const image = page.locator(".service-page-hero img");
    await expect
      .poll(() =>
        image.evaluate(
          (el: HTMLImageElement) => el.complete && el.naturalWidth > 0,
        ),
      )
      .toBeTruthy();
  }
  const unknown = await page.goto("/services/not-a-service");
  expect(unknown?.status()).toBe(404);
});

test("nested mobile navigation, keyboard escape and skip navigation work", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/services/trapping-and-monitoring");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to main content" }),
  ).toBeFocused();
  await page.getByRole("button", { name: "Open menu" }).click();
  const nav = page.getByRole("navigation", { name: "Mobile navigation" });
  await expect(
    nav.getByRole("link", { name: "About", exact: true }),
  ).toHaveAttribute("href", "/#about");
  await nav.getByRole("link", { name: "About", exact: true }).focus();
  await page.keyboard.press("Escape");
  await expect(nav).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
  await page.getByRole("button", { name: "Open menu" }).click();
  await page
    .getByRole("navigation", { name: "Mobile navigation" })
    .getByRole("link", { name: "Our Services", exact: true })
    .click();
  await expect(page).toHaveURL(/\/services$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "The right approach.",
  );
});

test("home links to service journeys and public capability boundaries remain clear", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.locator(".home-service-pathways .directory-card"),
  ).toHaveCount(6);
  await expect(page.locator(".coverage-note")).toContainText(
    "offshore islands",
  );
  await page.goto("/services/managed-hunting-and-permits");
  await expect(page.locator(".service-article")).toContainText(
    "does not issue permits",
  );
  await expect(page.locator(".service-article")).toContainText(
    "No DOC permit-issuing authority is claimed",
  );
  await page.goto("/services/ongoing-pest-management");
  await expect(page.locator(".service-article")).toContainText(
    "not represented as confirmed services",
  );
});
