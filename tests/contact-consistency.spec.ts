import { test, expect } from "@playwright/test";

test("contact text agrees with the form and only confirmed categories are advertised", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator(".contact-disclaimer")).toContainText(
    "Enquire online",
  );
  await expect(page.locator(".contact-disclaimer")).toContainText(
    "Hunting bookings, permit issuing and payments are not available",
  );
  await expect(
    page.getByRole("checkbox", { name: "Pest bird control", exact: true }),
  ).toHaveCount(0);
  await expect(
    page.getByRole("checkbox", { name: "Predator trapping", exact: true }),
  ).toBeVisible();
  await expect(page.locator(".footer-concept")).toContainText(
    "Online enquiries, phone or email",
  );
  await page.goto("/services/urban-pest-management");
  await expect(
    page.getByRole("link", { name: "Use our enquiry form", exact: true }),
  ).toHaveAttribute("href", "/#enquiry-form");
});

test("synthetic submission retains Mainland intake and payload without promising email delivery", async ({
  page,
}) => {
  const requests: { url: string; body: Record<string, unknown> }[] = [];
  await page.route("**/*", async (route) => {
    const request = route.request();
    if (request.method() !== "POST") return route.continue();
    requests.push({ url: request.url(), body: request.postDataJSON() });
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ ok: true, reference: "MPC-TEST01" }),
    });
  });
  await page.goto("/#enquiry-form");
  await page
    .getByRole("textbox", { name: "Name *", exact: true })
    .fill("Website contract test");
  await page
    .getByRole("textbox", { name: "Email", exact: true })
    .fill("website-test@example.invalid");
  await page
    .getByRole("textbox", { name: "How can we help? *", exact: true })
    .fill(
      "Synthetic test, intercepted locally. No real enquiry should be created.",
    );
  await page
    .getByRole("checkbox", { name: "Trapping & baiting", exact: true })
    .check();
  await page
    .getByRole("checkbox", { name: /I confirm Mainland Pest Control Limited/ })
    .check();
  await page.getByRole("button", { name: "Send enquiry", exact: true }).click();
  await expect(page.locator("#enquiry-form")).toContainText("MPC-TEST01");
  await expect(page.locator("#enquiry-form")).not.toContainText(
    "confirmation email",
  );
  expect(requests).toHaveLength(1);
  expect(requests[0].url).toContain("/functions/v1/mpc-website-enquiry");
  expect(requests[0].body).toMatchObject({
    services: ["trapping-baiting"],
    source_page: "/#contact",
    preferred_contact: "either",
    privacy_ack: true,
  });
  expect(requests[0].body).toHaveProperty("started_at");
  expect(requests[0].body).toHaveProperty("website", "");
});
