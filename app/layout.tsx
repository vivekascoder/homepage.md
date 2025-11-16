import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Homepage.md",
  description: "Markdown editor with persistent storage",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
