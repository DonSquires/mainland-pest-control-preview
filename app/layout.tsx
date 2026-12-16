import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Mainland Pest Control | Website concept",
  description:
    "An interactive concept for Mainland Pest Control Limited. For discussion only; not an approved production website.",
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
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
