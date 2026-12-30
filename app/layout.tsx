import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Construction Control Center",
  description: "Środowisko lokalne Construction Control Center.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pl" className="min-h-full antialiased">
      <body className="min-h-screen flex flex-col">{children}</body>
    </html>
  );
}

