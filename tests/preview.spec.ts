import { test, expect } from "@playwright/test";
test.beforeEach(async ({ page }) => {
  await page.goto("/");
});
test("concept, navigation and responsive layout", async ({
  page,
}, testInfo) => {
  await expect(page).toHaveTitle(/Mainland Pest Control.*concept/);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    /noindex/,
  );
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "FORESTS TO FARMLAND. PRACTICAL PEST MANAGEMENT.",
  );
  await expect(page.locator(".hero-eyebrow")).toHaveText(
    "MAINLAND PEST CONTROL",
  );
  await expect(page.locator(".hero-tagline")).toHaveText(
    "Defending the very soul of our land from the relentless onslaught of invasive pests.",
  );
  await expect(page.locator(".hero-tagline em")).toHaveCSS(
    "font-style",
    "italic",
  );
  await expect(page.locator(".hero-description")).toHaveText(
    "Specialist mammalian pest management across forestry, farmland, urban environments, parks and reserves.",
  );
  await expect(
    page.getByRole("link", { name: "Request Pest Control", exact: true }),
  ).toHaveAttribute("href", "#contact");
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBeTruthy();
  for (const href of await page
    .locator('a[href^="#"]')
    .evaluateAll((as) => as.map((a) => a.getAttribute("href")!)))
    expect(await page.locator(href).count()).toBe(1);
  if (testInfo.project.name === "mobile") {
    await page.getByRole("button", { name: "Open menu" }).click();
    await expect(
      page.getByRole("navigation", { name: "Mobile navigation" }),
    ).toBeVisible();
    await page
      .getByRole("navigation", { name: "Mobile navigation" })
      .getByRole("link", { name: "Our Services" })
      .click();
    await expect(page.getByRole("button", { name: "Open menu" })).toBeVisible();
  }
});
test("all service and species cards open and close accessible details", async ({
  page,
}) => {
  for (const card of await page.locator(".service-card, .species-card").all()) {
    await card.click();
    await expect(page.locator("dialog[open]")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.locator("dialog[open]")).toHaveCount(0);
  }
});
test("hunting is a preview, report categories are separate and downloads work", async ({
  page,
}) => {
  await page.getByRole("button", { name: "Hunter bookings" }).click();
  await expect(page.getByRole("dialog")).toContainText(
    "does not issue permits",
  );
  await page
    .getByRole("button", { name: "Close details" })
    .filter({ visible: true })
    .click();
  await page
    .getByRole("button", { name: "Hunter returns", exact: true })
    .click();
  await expect(
    page.getByRole("table", { name: "Demonstration hunter returns" }),
  ).toContainText("Unverified");
  await expect(page.getByRole("table")).not.toContainText("Possums");
  await page
    .getByRole("button", { name: "Professional records", exact: true })
    .click();
  await expect(page.getByRole("table")).toContainText("Demo only");
  const dl = page.waitForEvent("download");
  await page
    .getByRole("button", { name: "Download demonstration summary" })
    .click();
  expect((await dl).suggestedFilename()).toBe("DEMO-mainland-report.txt");
});
test("form validates, phone preference is reversible, no enquiry network or storage", async ({
  page,
}) => {
  const requests: string[] = [];
  page.on("request", (req) => {
    if (["POST", "PUT", "PATCH"].includes(req.method()))
      requests.push(req.url());
  });
  await page
    .getByRole("button", { name: "Preview enquiry submission" })
    .click();
  await expect(page.locator('input[name="name"]')).toBeFocused();
  await page.getByLabel("Name *", { exact: true }).fill("Preview Reviewer");
  await page
    .getByLabel("Email *", { exact: true })
    .fill("reviewer@example.com");
  await page.getByLabel("Property location *").fill("Sample Tasman property");
  await page.getByLabel("Property type *").selectOption("Forestry estate");
  await page.getByLabel("Service required *").selectOption("Forestry contract");
  await page
    .getByLabel("What’s happening on your property? *")
    .fill("Fictional enquiry for testing only.");
  await page.getByRole("radio", { name: "Phone", exact: true }).check();
  await expect(page.locator('input[name="phone"]')).toHaveAttribute(
    "required",
    "",
  );
  await page.getByRole("radio", { name: "Email", exact: true }).check();
  await expect(page.locator('input[name="phone"]')).not.toHaveAttribute(
    "required",
    "",
  );
  await page
    .getByRole("button", { name: "Preview enquiry submission" })
    .click();
  await expect(page.getByRole("status")).toContainText(
    "Nothing was sent or stored",
  );
  expect(requests).toEqual([]);
  expect(
    await page.evaluate(() => ({
      local: localStorage.length,
      session: sessionStorage.length,
    })),
  ).toEqual({ local: 0, session: 0 });
  await page.getByRole("button", { name: "Try another enquiry" }).click();
  await expect(page.getByLabel("Name *", { exact: true })).toHaveValue("");
});

test("hero wording fits narrow mobile and desktop widths", async ({ page }) => {
  for (const width of [360, 390, 768, 1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const heading = page.getByRole("heading", { level: 1 });
    await expect(heading).toBeVisible();
    await expect(heading).not.toContainText("ON THE GROUND");
    const tagline = page.locator(".hero-tagline");
    const lines = await tagline.evaluate((el) => {
      const range = document.createRange();
      range.selectNodeContents(el.querySelector("em")!);
      return new Set(
        Array.from(range.getClientRects(), (rect) => Math.round(rect.top)),
      ).size;
    });
    if (width >= 1024) expect(lines).toBe(1);
    if (width <= 390) expect(lines).toBeGreaterThan(1);
    expect(
      await tagline.evaluate((el) => el.scrollWidth <= el.clientWidth),
    ).toBeTruthy();
    const bounds = await heading.boundingBox();
    expect(bounds!.x).toBeGreaterThanOrEqual(0);
    expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(width);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBeTruthy();
  }
});

test("owner-confirmed environments and methods retain scope boundaries", async ({
  page,
}) => {
  const services = page.locator("#services");
  for (const title of [
    "Forestry and plantations",
    "Farms and rural properties",
    "Councils, parks and reserves",
    "Urban and residential environments",
    "Specialist and difficult-access locations",
  ]) {
    await expect(
      services.getByRole("heading", { name: title, exact: true }),
    ).toBeVisible();
  }
  const methods = services.locator(".compliance-note");
  for (const method of [
    "Helicopter-supported operations",
    "Professional hunting dogs",
    "Trapping",
    "Ground-based shooting",
    "Day and night operations",
    "Thermal imaging",
    "Poisoning programmes",
    "Specialist targeted pest management",
  ]) {
    await expect(methods).toContainText(method);
  }
  await expect(methods).toContainText(
    "aerial poisoning is not advertised without separate confirmation",
  );
  await expect(services.locator(".scope-note")).toContainText(
    "not general insect extermination",
  );
  await expect(services).not.toContainText(
    "No insect extermination, chemical spraying or poisoning services",
  );
  await services
    .getByRole("button", { name: /Urban and residential environments/ })
    .click();
  await expect(page.getByRole("dialog")).toContainText(
    "Not every operational method is suitable for every environment",
  );
  await page.keyboard.press("Escape");
  await services
    .getByRole("button", { name: /Compliance support & reporting/ })
    .click();
  await expect(page.getByRole("dialog")).toContainText(
    "Operational reporting records the work",
  );
  await expect(page.getByRole("dialog")).toContainText(
    "Compliance-support services remain proposed",
  );
  await expect(page.getByRole("dialog")).toContainText(
    "proposed RAMS/FCM integrations are not connected",
  );
  await page.keyboard.press("Escape");
  await expect(page.locator("#programmes")).toContainText(
    "fictional demonstration records only",
  );
  for (const width of [360, 390, 768, 1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const selector of [
      ".hero-actions",
      "#services .service-grid",
      "#services .compliance-note",
    ]) {
      const box = await page.locator(selector).boundingBox();
      expect(box!.x).toBeGreaterThanOrEqual(0);
      expect(box!.x + box!.width).toBeLessThanOrEqual(width);
    }
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBeTruthy();
  }
});
