import type { Metadata } from "next";
import { Roboto_Condensed, Roboto_Mono } from "next/font/google";
import { siteUrl } from "@/data/content";
import "./globals.css";

const robotoCondensed = Roboto_Condensed({ variable: "--font-condensed", subsets: ["latin"], weight: ["300", "400", "500", "700"] });
const robotoMono = Roboto_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["400", "700"] });
const description = "Eugene Mahaso is a Nottingham-based Computer Science undergraduate and full-stack developer focused on Java, Spring Boot, REST APIs and Next.js. Seeking a 2027 UK software engineering placement.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Eugene Mahaso | Software Engineering Portfolio", template: "%s | Eugene Mahaso" },
  description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", title: "Eugene Mahaso | Software Engineering Portfolio", description, url: siteUrl, siteName: "Eugene Mahaso", locale: "en_GB" },
  twitter: { card: "summary_large_image", title: "Eugene Mahaso | Software Engineering Portfolio", description, images: ["/opengraph-image"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${robotoCondensed.variable} ${robotoMono.variable}`}><body>{children}</body></html>;
}
