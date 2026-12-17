import type { Metadata, Viewport } from "next";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/nunito/400.css";
import "@fontsource/nunito/600.css";
import "@fontsource/nunito/800.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alyssa Alexandra Lee",
  description:
    "Data analyst working in Python, SQL and machine learning. Experience in electricity price forecasting, real-time trading dashboards and data pipelines.",
  openGraph: {
    title: "Alyssa Alexandra Lee",
    description: "Data analyst working in Python, SQL and machine learning.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffd9e4" },
    { media: "(prefers-color-scheme: dark)", color: "#1f0e17" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
