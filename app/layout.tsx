import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mi App del Clima",
  description: "App del Clima con Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        
        <link rel="manifest" href="/manifest.json" />

        <meta name="theme-color" content="#0070f3" />

        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="ClimaApp" />
      </head>
      <body>{children}</body>
    </html>
  );
}