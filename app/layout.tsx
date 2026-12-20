import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://kashishbhutani.github.io/portfolio/"),
  title: "Kashish Bhutani — Senior Full-Stack Engineer",
  description:
    "Kashish Bhutani is a full-stack engineer building dependable products across responsive interfaces, backend services, and cloud infrastructure. Currently at Articore Group, working across Redbubble and TeePublic.",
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
      "End-to-end product engineering across frontend experiences, backend services, cloud infrastructure, and production delivery.",
    type: "website",
  },
  alternates: {
    canonical: "https://kashishbhutani.github.io/portfolio/",
  },
  icons: {
    icon: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/site-icon.svg?v=2`,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
