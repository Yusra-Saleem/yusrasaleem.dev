import type { Metadata } from "next";
import { Space_Grotesk, Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/ui/SmoothScroll";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://yusrasaleem.dev"),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "Yusra Saleem | AI Systems Architect & Full-Stack Engineer",
    template: "%s | Yusra Saleem",
  },
  description: "Yusra Saleem builds autonomous agent swarms, autonomous multi-agent workflow systems, and scalable production SaaS platforms.",
  keywords: [
    "Yusra Saleem",
    "AI Systems Architect",
    "Autonomous Agents",
    "OpenAI Agents SDK",
    "Multi-Agent Swarms",
    "Full-Stack Engineer",
    "Next.js 15",
    "FastAPI",
    "SaaS Engineer"
  ],
  authors: [{ name: "Yusra Saleem", url: "https://yusrasaleem.dev" }],
  creator: "Yusra Saleem",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://yusrasaleem.dev",
    title: "Yusra Saleem | AI Systems Architect & Full-Stack Engineer",
    description: "Systems engineer specializing in autonomous agent swarms, deterministic RAG pipelines, and scalable production SaaS.",
    siteName: "Yusra Saleem Console",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Yusra Saleem - AI Systems Architect & Full-Stack Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yusra Saleem | AI Systems Architect & Full-Stack Engineer",
    description: "Autonomous Agent Swarms, Deterministic RAG, and Production SaaS Platforms.",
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
      "image": "https://yusrasaleem.dev/yusra_profile1.png",
      "sameAs": [
        "https://github.com/Yusra-Saleem",
        "https://linkedin.com/in/yusra-saleem-dev",
        "https://x.com/yusrasaleem_dev",
        "https://instagram.com/yusrasaleem.dev"
      ],
      "knowsAbout": [
        "Autonomous AI Agents",
        "OpenAI Agents SDK",
        "Model Context Protocol (MCP)",
        "Next.js 15",
        "Python FastAPI",
        "PostgreSQL",
        "Qdrant Vector DB",
        "Deterministic RAG",
        "Full-Stack SaaS Architecture"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://yusrasaleem.dev/#website",
      "url": "https://yusrasaleem.dev",
      "name": "Yusra Saleem — Autonomous AI & Systems Architect Portfolio Console",
      "description": "High-performance portfolio console showcasing full-stack SaaS architectures, multi-agent frameworks, and verified technical capabilities.",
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
      className={`${spaceGrotesk.variable} ${inter.variable} ${cormorantGaramond.variable} dark`}
    >
      <body suppressHydrationWarning className="min-h-screen bg-background text-foreground selection:bg-accent selection:text-background antialiased relative">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
