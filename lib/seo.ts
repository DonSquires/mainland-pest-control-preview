import type { Metadata } from "next";

export const siteUrl = "https://mainlandpest.co.nz";
export const siteName = "Mainland Pest Control";
export const isProduction = process.env.VERCEL_ENV === "production";

export function pageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  const url = `${siteUrl}${path}`;
  const images = [
    {
      url: `${siteUrl}/images/field-survey-hero.webp`,
      width: 1905,
      height: 789,
      alt: "Mainland Pest Control — New Zealand-wide pest management",
    },
  ];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_NZ",
      siteName,
      title,
      description,
      url,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: images.map((image) => image.url),
    },
  };
}

export const organisation = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteUrl}/#organisation`,
  name: siteName,
  legalName: "Mainland Pest Control Limited",
  url: siteUrl,
  logo: `${siteUrl}/images/mainland-logo.png`,
  telephone: "+64275306230",
  email: "ops@mainlandpest.co.nz",
  areaServed: { "@type": "Country", name: "New Zealand" },
};

export function breadcrumbData(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}
