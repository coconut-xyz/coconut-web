import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Coconut",
  description: "Watch, shop, connect, travel, and eat.",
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
