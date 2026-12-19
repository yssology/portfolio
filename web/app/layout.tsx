import type { Metadata, Viewport } from "next";
import "@fontsource/playfair-display/500.css";
import "@fontsource/playfair-display/600.css";
import "@fontsource/playfair-display/600-italic.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/600-italic.css";
import "@fontsource/inter/700.css";
import "./globals.css";

const SITE_URL = process.env.SITE_URL ?? "https://alyssa-lee.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Alyssa Alexandra Lee | Data Analyst",
    template: "%s",
  },
  description:
    "Data analyst at Docquity building HCP lookalike models, content preference models and dashboards in Python, SQL and machine learning. Previously forecasting electricity prices in the Philippine spot market.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Alyssa Alexandra Lee | Data Analyst",
    description: "Machine learning models, data pipelines and dashboards in Python and SQL.",
    url: "/",
    siteName: "Alyssa Alexandra Lee",
    locale: "en_PH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alyssa Alexandra Lee | Data Analyst",
    description: "Machine learning models, data pipelines and dashboards in Python and SQL.",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#131116" },
  ],
};

// Pick the saved theme (or the system one) before the page paints, so there is no flash
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
