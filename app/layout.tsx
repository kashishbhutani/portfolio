import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://kashishbhutani.github.io/portfolio/"),
  title: "Kashish Bhutani — Senior Full-Stack Engineer",
  description:
    "Senior Full-Stack Engineer building scalable SaaS platforms with Ruby on Rails, React, Next.js, TypeScript, AWS, and distributed systems.",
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
      "Backend-first full-stack engineering across SaaS, platform modernization, search, and cloud systems.",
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
