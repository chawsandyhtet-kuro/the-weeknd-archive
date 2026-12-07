import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "After Hours Archive — The Weeknd Discography & Era Index",
  description:
    "The definitive Abel Tesfaye discography & era archive. Explore full tracklists, sonic aesthetics, standout singles, and curate your nocturnal setlist.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#050507] text-[#FAFAFA] font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
