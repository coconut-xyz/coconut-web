import type { Metadata } from "next";
import { Footer } from "@/app/components/Footer";
import { Header } from "@/app/components/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Coconut, LLC",
    template: "%s · Coconut",
  },
  description:
    "Coconut is a Honolulu lifestyle, commerce, and technology company. Shop, pay, wireless, music, TV, travel, and membership.",
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
