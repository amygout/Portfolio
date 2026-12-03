import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Amy Gout — Junior UX-designer",
  description:
    "Portfolio van Amy Gout, een junior UX-designer die heldere, mensgerichte digitale ervaringen maakt.",
  openGraph: {
    title: "Amy Gout — Junior UX-designer",
    description: "Portfolio van Amy Gout, junior UX-designer.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
