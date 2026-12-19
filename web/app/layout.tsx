import type { Metadata, Viewport } from "next";
import "@fontsource/playfair-display/500.css";
import "@fontsource/playfair-display/600.css";
import "@fontsource/playfair-display/600-italic.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/400-italic.css";
import "@fontsource/inter/600-italic.css";
import "@fontsource/inter/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alyssa Alexandra Lee | Data Analyst",
  description:
    "Data analyst at Docquity building HCP lookalike models, content preference models and dashboards in Python, SQL and machine learning. Previously forecasting electricity prices in the Philippine spot market.",
  openGraph: {
    title: "Alyssa Alexandra Lee | Data Analyst",
    description: "Lookalike models, preference models and dashboards in Python, SQL and machine learning.",
    type: "website",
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
