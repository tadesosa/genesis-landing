import type { Metadata, Viewport } from "next";
import { SITE } from "@/content/site";
import { fontVariables } from "./fonts";
import "./globals.css";

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: SITE.title,
    template: `%s · ${SITE.lab}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: "Facundo Gigli" }],
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#0D141C",
  colorScheme: "dark",
};

// Marca que hay JavaScript antes de pintar: así los elementos `.reveal` arrancan ocultos
// solo cuando pueden animarse (sin JS se ven directamente).
const jsFlag = "document.documentElement.classList.add('js')";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: jsFlag }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
