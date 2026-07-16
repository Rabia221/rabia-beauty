import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Rabia Beauty | Luxury Makeup Pakistan",
    template: "%s | Rabia Beauty",
  },
  description: "Premium makeup designed to reveal your beauty and confidence.",
  openGraph: {
    title: "Rabia Beauty",
    description: "Luxury makeup for every beautiful you.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
