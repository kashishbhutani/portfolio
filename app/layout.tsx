import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://kashishbhutani.github.io/portfolio/"),
  title: "Kashish Bhutani — Senior Full-Stack Engineer",
  description:
    "Kashish Bhutani builds SaaS and e-commerce products with Ruby on Rails, React, Next.js, and AWS. Currently at Articore Group, working across Redbubble and TeePublic.",
  keywords: [
    "Kashish Bhutani",
    "Senior Software Engineer",
    "Ruby on Rails",
    "React",
    "Next.js",
    "TypeScript",
    "AWS",
    "Distributed Systems",
  ],
  authors: [{ name: "Kashish Bhutani" }],
  openGraph: {
    title: "Kashish Bhutani — Senior Full-Stack Engineer",
    description:
      "Full-stack engineering across SaaS and e-commerce, with depth in Rails, backend architecture, platform modernization, and production reliability.",
    type: "website",
  },
  alternates: {
    canonical: "https://kashishbhutani.github.io/portfolio/",
  },
  icons: {
    icon: "https://kashishbhutani.github.io/portfolio/site-icon.svg",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
