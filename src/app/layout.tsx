import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://yusrasaleem.dev"),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "Yusra Saleem | Full-Stack & AI Systems Developer",
    template: "%s | Yusra Saleem",
  },
  description: "Yusra Saleem builds practical AI agent workflows, document RAG search systems, and full-stack web applications with Next.js, FastAPI, and PostgreSQL.",
  keywords: [
    "Yusra Saleem",
    "AI Systems Developer",
    "OpenAI Agents SDK",
    "Model Context Protocol",
    "Full-Stack Developer",
    "Next.js 15",
    "FastAPI",
    "PostgreSQL",
    "Qdrant Vector DB"
  ],
  authors: [{ name: "Yusra Saleem", url: "https://yusrasaleem.dev" }],
  creator: "Yusra Saleem",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://yusrasaleem.dev",
    title: "Yusra Saleem | Full-Stack & AI Systems Developer",
    description: "Building practical AI agent workflows, document search systems, and full-stack Next.js and FastAPI applications.",
    siteName: "Yusra Saleem Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Yusra Saleem Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yusra Saleem | Full-Stack & AI Systems Developer",
    description: "AI agent workflows, document RAG systems, and full-stack Next.js & FastAPI applications.",
    creator: "@yusrasaleem_dev",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://yusrasaleem.dev/#person",
      "name": "Yusra Saleem",
      "jobTitle": "Full-Stack & AI Systems Engineer",
      "url": "https://yusrasaleem.dev",
      "image": "https://yusrasaleem.dev/yusra_profile1.webp",
      "sameAs": [
        "https://github.com/Yusra-Saleem",
        "https://linkedin.com/in/yusra-saleem-dev",
        "https://x.com/yusrasaleem_dev",
        "https://instagram.com/yusrasaleem.dev"
      ],
      "knowsAbout": [
        "OpenAI Agents SDK",
        "Model Context Protocol (MCP)",
        "Next.js 15",
        "React 19",
        "TypeScript",
        "Python FastAPI",
        "PostgreSQL",
        "Neon Postgres",
        "Qdrant Vector DB",
        "Sanity CMS",
        "Docusaurus",
        "Docker"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://yusrasaleem.dev/#website",
      "url": "https://yusrasaleem.dev",
      "name": "Yusra Saleem | Full-Stack & AI Systems Portfolio",
      "description": "Portfolio showcasing full-stack Next.js web applications, AI agent workflows, and FastAPI RAG projects.",
      "publisher": { "@id": "https://yusrasaleem.dev/#person" }
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} dark`}
    >
      <body suppressHydrationWarning className="min-h-screen bg-background text-foreground selection:bg-accent selection:text-background antialiased relative">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
