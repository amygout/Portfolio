import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Amy Gout — Product designer",
  description:
    "Portfolio van Amy Gout, een product designer met een achtergrond in grafisch ontwerp en UX.",
  openGraph: {
    title: "Amy Gout — Product designer",
    description: "Portfolio van Amy Gout, product designer.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="nl">
      <body className="antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
