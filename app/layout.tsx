import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL || "http://localhost:3000"),
  title: "Aspen Ridge Estate | Okanagan Winery",
  description: "Small-lot Okanagan wines, tasting room visits, and the Ridge Wine Club in Lake Country, British Columbia.",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
  openGraph: {
    title: "Aspen Ridge Estate",
    description: "Rooted here. Made to wander.",
    images: [{ url: "/og.png", width: 1734, height: 909, alt: "Aspen Ridge Estate overlooking Okanagan Lake" }],
  },
  twitter: { card: "summary_large_image", title: "Aspen Ridge Estate", description: "Rooted here. Made to wander.", images: ["/og.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
