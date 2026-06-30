import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Birdbrain IT – Webbplatsplanerare (publik test)",
  description: "Publik testversion av Birdbrain IT:s interaktiva webbplatsplanerare.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="sv" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
