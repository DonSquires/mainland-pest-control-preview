import type { Metadata } from "next";
import "./globals.css";
const isProduction = process.env.VERCEL_ENV === "production";
export const metadata: Metadata = {
  metadataBase: new URL("https://mainlandpest.co.nz"),
  title: "Mainland Pest Control | Practical Mammalian Pest Management",
  description:
    "Specialist mammalian pest control across New Zealand. Property-specific services for forestry, farms, parks, reserves and urban environments. Contact Mainland Pest Control.",
  alternates: { canonical: "https://mainlandpest.co.nz/" },
  robots: {
    index: isProduction,
    follow: isProduction,
    googleBot: { index: isProduction, follow: isProduction },
  },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-NZ">
      <body>{children}</body>
    </html>
  );
}
