import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Brand Slide Generator",
  description: "Create branded PowerPoint presentations with the Modern Gradient Theme design system",
  keywords: ["PowerPoint", "presentations", "branding", "slides", "design system"],
  authors: [{ name: "Brand Slide Generator" }],
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
