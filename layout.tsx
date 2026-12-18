import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI SAHNA — Your AI Creative Space",
  description: "Create videos, images and ideas with AI Sahna.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="uz">
      <body>{children}</body>
    </html>
  );
}
