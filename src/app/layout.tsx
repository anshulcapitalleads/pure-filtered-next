import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pure Filtered | Advanced Whole Home Water Filtration",
  description: "Get the most advanced whole home water filtration system for $0 upfront & 0% interest. Made in Australia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
