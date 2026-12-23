import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@/styles/globals.css";
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/toast";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  metadataBase: new URL("https://anirban-business-fund.vercel.app"),
  alternates: {
    canonical: "/",
    languages: { en: "/en", bn: "/bn" },
  },
  title: {
    default: "Anirban Business Fund",
    template: "%s | Anirban Business Fund",
  },
  description:
    "Anirban Business Fund brings members together through regular contributions, collective business opportunities, and a shared vision for long-term growth.",
  classification: "Teamwork",
  authors: [
    { name: "Al amin, alaminmridha2004@gmail.com" },
    { name: "Arvin Tushar", url: "https://arvin-tushar.vercel.app" },
  ],
  keywords: [
    "anirban business fund",
    "anirban donation fund",
    "anirban organization",
    "anirban",
    "abf",
  ],
  icons: {
    icon: [
      //! Android Icons
      {
        rel: "icon",
        type: "image/png",
        sizes: "48x48",
        url: "/favicon/android-icon-48x48.png",
      },

      //! Apple Icons
      {
        rel: "apple-touch-icon",
        type: "image/ico",
        url: "/favicon/apple-icon.png",
      },

      //! Favion Icons
      {
        rel: "icon",
        type: "image/ico",
        url: "/favicon/favicon-dark.ico",
        media: "(prefers-color-scheme: dark)",
      },
      {
        rel: "icon",
        type: "image/ico",
        url: "/favicon/favicon-light.ico",
        media: "(prefers-color-scheme: light)",
      },
      {
        rel: "icon",
        type: "image/png",
        sizes: "16x16",
        url: "/favicon/favicon-16x16.png",
      },
      {
        rel: "icon",
        type: "image/png",
        sizes: "32x32",
        url: "/favicon/favicon-32x32.png",
      },
      {
        rel: "icon",
        type: "image/png",
        sizes: "96x96",
        url: "/favicon/favicon-96x96.png",
      },
    ],
  },
  manifest: "/favicon/manifest.json",
  openGraph: {
    title: "Anirban Business Fund",
    description:
      "Anirban Business Fund brings members together through regular contributions, collective business opportunities, and a shared vision for long-term growth.",
    url: "https://anirban-business-fund.vercel.app",
    siteName: "Anirban Business Fund",
    locale: "en_US",
    images: [
      {
        url: "/anirban-og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Anirban Business Fund",
        type: "image/jpeg",
        secureUrl:
          "https://anirban-business-fund.vercel.app/anirban-og-image.jpg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anirban Business Fund",
    description:
      "Anirban Business Fund brings members together through regular contributions, collective business opportunities, and a shared vision for long-term growth.",
    images: ["/anirban-og-image.jpg"],
  },
  robots: {
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={cn("dark", inter.variable, "font-sans")}>
      <body>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
