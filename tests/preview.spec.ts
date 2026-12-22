import { test, expect } from "@playwright/test";
test.beforeEach(async ({ page }) => {
  await page.route("**/functions/v1/mpc-website-enquiry", (route) =>
    route.fulfill({
      status: 503,
      contentType: "application/json",
      body: JSON.stringify({ ok: false, error: "test_unavailable" }),
    }),
  );
  await page.goto("/");
});
test("public website, navigation and responsive layout", async ({
  page,
}, testInfo) => {
  await expect(page).toHaveTitle(/Mainland Pest Control.*Practical/);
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
    "Specialist Mammalian Pest Control Across New Zealand",
  );
  await expect(
    page.getByRole("link", {
      name: "Send a pest-control enquiry",
      exact: true,
    }),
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
  for (const card of await page
    .locator(".service-details, .species-card")
    .all()) {
    await card.click();
    await expect(page.locator("dialog[open]")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.locator("dialog[open]")).toHaveCount(0);
  }
});
test("hunting availability and sample report categories are separate and downloads work", async ({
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
test("live contact is preferred with separate Mainland identity and phone fallback", async ({
  page,
}) => {
  await expect(page.locator("form")).toHaveCount(1);
  await expect(
    page.getByRole("heading", {
      name: "Send a pest-control enquiry",
      exact: true,
    }),
  ).toBeVisible();
  await expect(page.locator(".quick-call")).toHaveAttribute(
    "href",
    "tel:+64275306230",
  );
  await expect(page.locator(".live-contact-card")).not.toContainText("24/7");
  await expect(
    page.getByRole("checkbox", { name: "Pest bird control" }),
  ).toHaveCount(0);
  await expect(page.locator("#contact")).not.toContainText(
    "enquiry submissions and hunting bookings are not available",
  );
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
    if (width >= 1024) expect(lines).toBeGreaterThanOrEqual(1);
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

test("clear services, individual methods and documented scope boundaries", async ({
  page,
}) => {
  const services = page.locator("#services");
  await expect(services.locator(".service-card")).toHaveCount(5);
  for (const title of [
    "Forestry Pest Control",
    "Farms & Rural Properties",
    "Council Parks & Reserves",
    "Urban Pest Management",
    "Specialist Pest Operations",
  ]) {
    const card = services
      .locator(".service-card")
      .filter({ has: page.getByRole("heading", { name: title, exact: true }) });
    await card.locator("img").scrollIntoViewIfNeeded();
    await expect(card.locator("img")).toBeVisible();
    await expect
      .poll(() =>
        card
          .locator("img")
          .evaluate(
            (img: HTMLImageElement) => img.complete && img.naturalWidth > 0,
          ),
      )
      .toBeTruthy();
    await expect(
      card.getByRole("link", { name: "Enquire now" }),
    ).toHaveAttribute("href", "#contact");
    await card.getByRole("button", { name: /Service details/ }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
  }
  const methods = page.locator("#methods");
  await expect(methods.locator(".method-card")).toHaveCount(6);
  for (const method of [
    "Helicopter Operations",
    "Professional Hunting Dogs",
    "Ground Shooting",
    "Thermal Imaging",
    "Trapping",
    "Poisoning Programmes",
  ]) {
    await expect(
      methods.getByRole("heading", { name: method, exact: true }),
    ).toBeVisible();
  }
  await expect(methods).toContainText(
    "Aerial poisoning is not advertised without separate confirmation",
  );
  await expect(methods).toContainText("not automatically used together");
  await expect(services.locator(".scope-note")).toContainText(
    "not general insect extermination",
  );
  await page.locator("#programmes summary").click();
  await expect(page.locator("#programmes details")).toContainText(
    "Compliance-support services remain proposed",
  );
  await expect(page.locator("#programmes")).toContainText(
    "Kill counts alone do not establish population reduction or regulatory compliance",
  );
  await expect(page.locator(".report-preview")).toContainText("SAMPLE REPORT");
  await expect(page.locator(".safety-section")).not.toContainText(
    "marked draft",
  );
  await expect(page.locator(".operation-steps li")).toHaveCount(5);
  await expect(page.locator(".legal-identity")).toContainText("9400662");
  await expect(page.locator(".legal-identity")).toContainText("9429053402479");
  await expect(page.locator("footer")).not.toContainText("Protecting the land");
  // Public guidance PDFs are intentional; internal company documents must not be linked.
  expect(
    await page
      .locator('a[href$=".docx"], a[href$=".pdf"]')
      .evaluateAll((links) => links.map((link) => link.getAttribute("href"))),
  ).toEqual([
    "https://www.bionet.nz/assets/Uploads/Publications/P1-Humane-Trapping.pdf",
  ]);
  for (const width of [360, 390, 768, 1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBeTruthy();
    for (const selector of [
      ".hero-actions",
      ".service-grid",
      ".method-grid",
      ".operation-steps",
      ".field-gallery",
    ]) {
      for (const element of await page.locator(selector).all()) {
        const box = await element.boundingBox();
        expect(box!.x).toBeGreaterThanOrEqual(0);
        expect(box!.x + box!.width).toBeLessThanOrEqual(width);
      }
    }
  }
});

test("responsible management and website information retain material limitations", async ({
  page,
}) => {
  const standards = page.locator(".safety-section");
  await expect(
    standards.getByRole("heading", {
      name: "RESPONSIBLE PEST MANAGEMENT",
      exact: true,
    }),
  ).toBeVisible();
  await expect(standards).toContainText(
    "Practical Experience. Professional Standards.",
  );
  for (const consideration of [
    "Animal welfare and humane control methods",
    "Public and worker safety",
    "Protection of non-target animals",
    "Environmental impacts",
    "Landowner permissions and access restrictions",
    "Appropriate equipment and competent operators",
    "Documented activities and operational outcomes",
  ])
    await expect(standards).toContainText(consideration);
  await standards.getByText("Reference guidance", { exact: true }).click();
  for (const domain of [
    "mpi.govt.nz",
    "doc.govt.nz",
    "worksafe.govt.nz",
    "bionet.nz",
  ]) {
    await expect(standards.locator(`a[href*="${domain}"]`)).toHaveAttribute(
      "target",
      "_blank",
    );
  }
  await expect(standards.locator("img")).toHaveCount(1);
  await expect(standards).toContainText(
    "These are reference organisations only",
  );
  for (const detail of [
    "work undertaken",
    "operational dates",
    "target species",
    "recorded control results",
    "relevant supporting evidence",
    "recommended follow-up",
  ]) {
    await expect(page.locator("#programmes")).toContainText(detail);
  }
  await expect(page.locator("#about")).toContainText(
    "genuine passion for hunting",
  );
  await expect(page.locator("#about")).toContainText("Led by Rob Crawford");
  await expect(page.locator("#contact")).toContainText(
    "The enquiry form is our preferred first step",
  );
  const info = page.locator("#website-information");
  await expect(
    info.getByRole("heading", { name: "Website Information" }),
  ).toBeVisible();
  await info
    .getByRole("button", { name: "Website information & privacy" })
    .click();
  const dialog = page.getByRole("dialog", {
    name: "Website Information & Privacy",
    exact: true,
  });
  await expect(dialog).toContainText("automated RAMS remain unconnected here");
  await expect(dialog).toContainText(
    "are recorded for Mainland Pest Control Limited",
  );
  await expect(dialog).toContainText("do not imply endorsement, membership");
  await expect(dialog).toContainText("fictional demonstration data");
  await page.keyboard.press("Escape");
  for (const width of [360, 390, 768, 1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBeTruthy();
  }
});

test("supplied fern and coastal photographs load in the intended sections", async ({
  page,
}) => {
  for (const [selector, src] of [
    ["#about .about-photo img", "/images/coastal-outlook.webp"],
    ["#services .service-card:nth-of-type(3) img", "/images/native-ferns.webp"],
  ]) {
    const image = page.locator(selector);
    await image.scrollIntoViewIfNeeded();
    await expect(image).toHaveAttribute("src", src);
    await expect
      .poll(() =>
        image.evaluate(
          (el: HTMLImageElement) => el.complete && el.naturalWidth > 0,
        ),
      )
      .toBeTruthy();
  }
  await expect(page.locator(".hero-image")).toHaveAttribute(
    "src",
    "/images/field-survey-hero.webp",
  );
});

test("wildlife features retain full compositions and stack image-first on mobile", async ({
  page,
}) => {
  for (const [selector, ratio] of [
    [".wildlife-feature img[src*=kea]", 1430 / 763],
    [".wildlife-feature img[src*=weka]", 1910 / 805],
  ] as const) {
    const image = page.locator(selector);
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        image.evaluate(
          (el: HTMLImageElement) => el.complete && el.naturalWidth > 0,
        ),
      )
      .toBeTruthy();
    for (const width of [390, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      const box = await image.boundingBox();
      expect(box!.width / box!.height).toBeCloseTo(ratio, 1);
    }
  }
  await expect(page.locator(".biodiversity-feature figcaption")).toHaveText(
    "New Zealand native wildlife | Weka",
  );
  await expect(page.locator(".biodiversity-feature")).toContainText(
    "Weka are not a target species",
  );
  await expect(
    page.locator(
      'section.wildlife-feature[aria-labelledby="specialist-environments-heading"]',
    ),
  ).toContainText("Kea are native wildlife, not a target species");
  await page.setViewportSize({ width: 390, height: 844 });
  for (const feature of await page.locator(".wildlife-feature").all()) {
    const stacked = await feature.evaluate((el) => {
      const photo = el.querySelector("figure")!.getBoundingClientRect();
      const copy = el.querySelector(":scope > div")!.getBoundingClientRect();
      return photo.bottom <= copy.top;
    });
    expect(stacked).toBeTruthy();
  }
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBeTruthy();
  await expect(page.locator("#about .about-photo img")).toHaveAttribute(
    "src",
    "/images/coastal-outlook.webp",
  );
});

test("edited helicopter imagery loads without changing service boundaries", async ({
  page,
}) => {
  const feature = page.locator(".helicopter-feature");
  await expect(feature).toContainText("HELICOPTER-SUPPORTED OPERATIONS");
  await expect(feature).toContainText("aerial poisoning is not advertised");
  await expect(feature).toContainText("not a claim of aircraft ownership");
  for (const selector of [
    ".helicopter-feature img",
    ".helicopter-gallery img",
  ]) {
    const img = page.locator(selector);
    await img.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        img.evaluate(
          (el: HTMLImageElement) => el.complete && el.naturalWidth > 0,
        ),
      )
      .toBeTruthy();
    await expect(img).toHaveAttribute("src", /\.webp$/);
  }
  await expect(
    page.getByRole("link", { name: "Discuss helicopter support" }),
  ).toHaveAttribute("href", "#contact");
  for (const width of [390, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBeTruthy();
  }
});

test("authorised ground images and alpine panorama retain context and mobile stacking", async ({
  page,
}) => {
  for (const selector of [".ground-operations img", ".land-connection img"]) {
    for (const img of await page.locator(selector).all()) {
      await img.scrollIntoViewIfNeeded();
      await expect
        .poll(() =>
          img.evaluate(
            (el: HTMLImageElement) => el.complete && el.naturalWidth > 0,
          ),
        )
        .toBeTruthy();
      for (const width of [390, 1280]) {
        await page.setViewportSize({ width, height: 900 });
        const box = await img.boundingBox();
        const ratio = await img.evaluate(
          (el: HTMLImageElement) => el.naturalWidth / el.naturalHeight,
        );
        expect(box!.width / box!.height).toBeCloseTo(ratio, 1);
      }
    }
  }
  await expect(page.locator(".ground-operations")).toContainText(
    "Daytime and nighttime capabilities",
  );
  await expect(page.locator(".land-connection figcaption")).toContainText(
    "not a Mainland project site",
  );
  await expect(
    page.getByRole("link", { name: "Discuss ground operations" }),
  ).toHaveAttribute("href", "#contact");
  await page.setViewportSize({ width: 390, height: 844 });
  for (const feature of await page
    .locator(".ground-operations .wildlife-feature")
    .all()) {
    const stacked = await feature.evaluate((el) => {
      const photo = el.querySelector("figure")!.getBoundingClientRect();
      const copy = el.querySelector(":scope > div")!.getBoundingClientRect();
      return photo.bottom <= copy.top;
    });
    expect(stacked).toBeTruthy();
  }
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBeTruthy();
});

test("survey hero preserves subject with desktop copy right and mobile image above", async ({
  page,
}) => {
  const image = page.locator(".hero-image");
  await expect
    .poll(() =>
      image.evaluate(
        (el: HTMLImageElement) => el.complete && el.naturalWidth > 0,
      ),
    )
    .toBeTruthy();
  await page.setViewportSize({ width: 1280, height: 800 });
  expect((await page.locator(".hero h1").boundingBox())!.x).toBeGreaterThan(
    450,
  );
  await page.setViewportSize({ width: 390, height: 844 });
  const photo = await image.boundingBox(),
    copy = await page.locator(".hero-content").boundingBox();
  expect(photo!.y + photo!.height).toBeLessThanOrEqual(copy!.y);
  expect(photo!.width / photo!.height).toBeCloseTo(1905 / 789, 1);
});

test("curated trapping and monitoring distinguish recordings from thermal and fictional planning", async ({
  page,
}) => {
  await expect(page.locator(".field-section")).toContainText(
    "TARGETED TRAPPING",
  );
  await expect(page.locator(".monitoring-gallery")).toContainText(
    "not a live feed or thermal image",
  );
  await expect(page.locator(".demonstration-map")).toContainText(
    "Entirely fictional",
  );
  await expect(
    page.getByRole("img", {
      name: "Fictional pest-management planning diagram",
    }),
  ).toBeVisible();
  for (const selector of [
    ".curated-trap-photo img",
    ".monitoring-gallery img",
    "#services .service-card:first-child img",
  ]) {
    for (const image of await page.locator(selector).all()) {
      await image.scrollIntoViewIfNeeded();
      await expect
        .poll(() =>
          image.evaluate(
            (el: HTMLImageElement) => el.complete && el.naturalWidth > 0,
          ),
        )
        .toBeTruthy();
    }
  }
  await expect(page.locator("#thermal img")).toHaveAttribute(
    "src",
    "/images/thermal-night.webp",
  );
});

test("Stage 4 species and dog images load and retain previous profile photos", async ({
  page,
}) => {
  for (const [title, src] of [
    ["Deer", "deer-owner-photo"],
    ["Wild pigs", "wild-pig-owner-photo"],
    ["Wild goats", "wild-goat-owner-photo"],
  ]) {
    const card = page
      .locator(".species-card")
      .filter({ has: page.getByRole("heading", { name: title, exact: true }) });
    const img = card.locator("img");
    await img.scrollIntoViewIfNeeded();
    await expect(img).toHaveAttribute("src", new RegExp(src));
    await expect(img).toHaveCSS("object-fit", "contain");
    await card.click();
    await expect(
      page.getByRole("dialog").locator(".profile-support-image"),
    ).toBeVisible();
    await page.keyboard.press("Escape");
  }
  const dog = page
    .locator(".method-card")
    .filter({
      has: page.getByRole("heading", {
        name: "Professional Hunting Dogs",
        exact: true,
      }),
    })
    .locator("img");
  await dog.scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      dog.evaluate(
        (el: HTMLImageElement) => el.complete && el.naturalWidth > 0,
      ),
    )
    .toBeTruthy();
  const box = await dog.boundingBox();
  expect(box!.width / box!.height).toBeCloseTo(5 / 3, 1);
  await expect(page.locator(".hero-image")).toHaveAttribute(
    "src",
    "/images/field-survey-hero.webp",
  );
});

test("primary trapping replacement retains previous methods photo", async ({
  page,
}) => {
  const image = page.locator(".curated-trap-photo img");
  await image.scrollIntoViewIfNeeded();
  await expect(image).toHaveAttribute(
    "src",
    "/images/trapping-monitoring-primary.webp",
  );
  await expect
    .poll(() =>
      image.evaluate(
        (el: HTMLImageElement) => el.complete && el.naturalWidth > 0,
      ),
    )
    .toBeTruthy();
  const previous = page
    .locator(".method-card")
    .filter({
      has: page.getByRole("heading", { name: "Trapping", exact: true }),
    })
    .locator("img");
  await expect(previous).toHaveAttribute(
    "src",
    "/images/forestry-cage-trap.webp",
  );
  for (const width of [390, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBeTruthy();
  }
});

test("reused R&M content keeps videos controlled, team evidence limited and reports separate", async ({
  page,
}) => {
  const videos = page.locator(".reused-field-video video");
  await expect(videos).toHaveCount(2);
  for (const video of await videos.all()) {
    await expect(video).toHaveAttribute("controls", "");
    await expect(video).toHaveAttribute("preload", "none");
    await expect(video).not.toHaveAttribute("autoplay", "");
    await video.scrollIntoViewIfNeeded();
    await video.evaluate((el: HTMLVideoElement) => el.load());
    await expect
      .poll(() => video.evaluate((el: HTMLVideoElement) => el.readyState))
      .toBeGreaterThanOrEqual(1);
    const duration = await video.evaluate(
      (el: HTMLVideoElement) => el.duration,
    );
    expect(duration).toBeGreaterThan(19);
    expect(duration).toBeLessThan(21);
    await video.evaluate((el: HTMLVideoElement) => el.play());
    await expect
      .poll(() => video.evaluate((el: HTMLVideoElement) => el.currentTime))
      .toBeGreaterThan(0);
    await video.evaluate((el: HTMLVideoElement) => el.pause());
  }
  await expect(page.locator(".team-profiles")).toContainText("Rob Crawford");
  await expect(page.locator(".team-profiles")).toContainText("Pete");
  await expect(page.locator(".team-profiles")).toContainText(
    "pending verified source material and approval",
  );
  await expect(page.locator(".reporting-records")).toContainText(
    "Trap and bait-station inspections",
  );
  await expect(page.locator("body")).not.toContainText("2,450+");
  await expect(page.locator("body")).not.toContainText("1,550+");
  await expect(page.locator("#about")).not.toContainText("subsidiary");
});

test("context selections prefill but can be removed or changed", async ({
  page,
}) => {
  await page
    .locator(".service-card")
    .first()
    .getByRole("link", { name: "Enquire now", exact: true })
    .click();
  const selected = page.getByRole("checkbox", {
    name: "Forestry & rural blocks",
    exact: true,
  });
  await expect(selected).toBeChecked();
  await selected.uncheck();
  await expect(selected).not.toBeChecked();
  await page
    .getByRole("checkbox", { name: "Possum control", exact: true })
    .check();
  await expect(
    page.getByRole("checkbox", { name: "Possum control", exact: true }),
  ).toBeChecked();
});

async function fillEnquiry(page: import("@playwright/test").Page) {
  await page.locator("input[name=name]").fill("Synthetic Test");
  await page.locator("input[name=email]").fill("test@example.com");
  await page
    .locator("textarea[name=message]")
    .fill("Synthetic intercepted enquiry for automated checks only.");
  await page.locator("input[name=privacy_ack]").check();
}
test("valid reference confirms receipt without claiming email delivery", async ({
  page,
}) => {
  let payload: Record<string, unknown> | undefined;
  await page.route("**/functions/v1/mpc-website-enquiry", (route) => {
    payload = route.request().postDataJSON();
    return route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ ok: true, reference: "MPC-ABC123" }),
    });
  });
  await fillEnquiry(page);
  await page.getByRole("button", { name: "Send enquiry", exact: true }).click();
  await expect(page.locator(".live-contact-card")).toContainText("MPC-ABC123");
  await expect(page.locator(".live-contact-card")).not.toContainText(
    "has been sent",
  );
  expect(payload?.privacy_ack).toBe(true);
  await expect(page.locator(".live-contact-card")).toBeFocused();
});
test("missing receipt reference never fabricates success", async ({ page }) => {
  await page.route("**/functions/v1/mpc-website-enquiry", (r) =>
    r.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ ok: true, reference: null }),
    }),
  );
  await fillEnquiry(page);
  await page.getByRole("button", { name: "Send enquiry", exact: true }).click();
  await expect(
    page.locator(".live-contact-card").getByRole("alert"),
  ).toContainText("could not confirm receipt");
  await expect(page.locator("body")).not.toContainText("MPC-RECEIVED");
  await expect(page.locator("form")).toBeVisible();
});
test("server validation and rate limits remain actionable", async ({
  page,
}) => {
  await page.route("**/functions/v1/mpc-website-enquiry", (r) =>
    r.fulfill({
      status: 400,
      contentType: "application/json",
      body: JSON.stringify({
        ok: false,
        fields: { name: "Enter your name.", message: "Enter a message." },
      }),
    }),
  );
  await page.getByRole("button", { name: "Send enquiry", exact: true }).click();
  await expect(page.locator("input[name=name]")).toHaveAttribute(
    "aria-invalid",
    "true",
  );
  await expect(
    page.locator("[role=alert]").filter({ hasText: "Please check" }),
  ).toBeFocused();
  await page.route("**/functions/v1/mpc-website-enquiry", (r) =>
    r.fulfill({
      status: 429,
      contentType: "application/json",
      body: JSON.stringify({ ok: false, error: "rate_limited" }),
    }),
  );
  await fillEnquiry(page);
  await page.getByRole("button", { name: "Send enquiry", exact: true }).click();
  await expect(
    page.locator(".live-contact-card").getByRole("alert"),
  ).toContainText("Too many enquiries");
});

test("operating-method frames match and reuse existing assets", async ({
  page,
}) => {
  for (const [title, src] of [
    ["Helicopter Operations", "/images/helicopter-supported-flight.webp"],
    ["Ground Shooting", "/images/woodland-ground-operations.webp"],
  ]) {
    const img = page
      .locator(".method-card")
      .filter({ has: page.getByRole("heading", { name: title, exact: true }) })
      .locator("img");
    await img.scrollIntoViewIfNeeded();
    await expect(img).toHaveAttribute("src", src);
    await expect(img).toHaveCSS("object-fit", "contain");
  }
  for (const width of [390, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    const cards = page.locator(".method-card");
    const frames = await cards
      .locator(":scope > img, :scope > .method-icon")
      .all();
    for (const frame of frames) {
      const b = await frame.boundingBox();
      expect(b!.width / b!.height).toBeCloseTo(5 / 3, 1);
    }
    if (width === 1280) {
      const boxes = await Promise.all(
        (await cards.all()).map((c) => c.boundingBox()),
      );
      expect(boxes[0]!.height).toBeCloseTo(boxes[1]!.height, 0);
      expect(boxes[1]!.height).toBeCloseTo(boxes[2]!.height, 0);
    }
  }
});

test("launch metadata and public content are not a concept or dummy enquiry", async ({
  page,
}) => {
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://mainlandpest.co.nz",
  );
  await expect(page.locator("body")).not.toContainText(
    "OWNER DISCUSSION PREVIEW",
  );
  await expect(page.locator("body")).not.toContainText(
    "PREVIEW ENQUIRY SUBMISSION",
  );
  await expect(page.locator("body")).not.toContainText(
    "not an approved production website",
  );
  await expect(page.locator(".report-preview")).toContainText("FICTIONAL DATA");
});
