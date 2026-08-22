import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "./globals.css";
import { ThemeProvider } from "./provider";

const inter = Inter({ subsets: ["latin"] });

// Set NEXT_PUBLIC_SITE_URL to the production domain so OG/Twitter image
// URLs resolve absolutely. Without it, link previews fall back to localhost.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const title = "Ishmam Ahmed | Software Engineer";
const description =
  "Software engineer building efficient, scalable and reliable software. Full-stack and mobile work, plus progressive rock guitar. See recent projects and get in touch.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "Ishmam Ahmed",
    "software engineer",
    "full-stack developer",
    "mobile developer",
    "portfolio",
  ],
  authors: [{ name: "Ishmam Ahmed" }],
  creator: "Ishmam Ahmed",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Ishmam Ahmed",
    title,
    description,
    images: [
      {
        url: "/ish.png",
        width: 800,
        height: 800,
        alt: "Ishmam Ahmed",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/ish.png"],
  },
  icons: { icon: "/ishlogo.png" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
