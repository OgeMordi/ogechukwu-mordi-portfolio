import type { Metadata, Viewport } from "next";
import { Figtree, JetBrains_Mono, Young_Serif } from "next/font/google";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const youngSerif = Young_Serif({
  variable: "--font-young-serif",
  subsets: ["latin"],
  weight: "400",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const description =
  "Ogechukwu Mordi, cloud support engineer: Microsoft Azure, Windows Server and Microsoft 365. Certified AZ-305, AZ-104 and AZ-900.";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : "https://ogechukwu-mordi-portfolio.vercel.app"),
  ),
  title: "Ogechukwu Mordi · Cloud Support Engineer",
  description,
  authors: [{ name: "Ogechukwu Mordi" }],
  openGraph: {
    title: "Ogechukwu Mordi · Cloud Support Engineer",
    description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Ogechukwu Mordi" }],
    type: "website",
  },
  twitter: { card: "summary_large_image", images: ["/og.jpg"] },
};

export const viewport: Viewport = {
  themeColor: "#fbf6f8",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${figtree.variable} ${youngSerif.variable} ${jetbrains.variable} antialiased`}>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
