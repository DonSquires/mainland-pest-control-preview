import type { Metadata } from "next";
import "./globals.css";
import { isProduction, organisation, pageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/structured-data";
import { Analytics } from "@vercel/analytics/next";
export const metadata: Metadata = {
  metadataBase: new URL("https://mainlandpest.co.nz"),
  ...pageMetadata(
    "Mainland Pest Control | Practical Pest Management NZ",
    "New Zealand-wide mammalian pest control for forests, farms, conservation land and urban properties. Trapping, ground shooting, helicopter support and ongoing management.",
    "",
  ),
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
      <body>
        <StructuredData data={organisation} />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
