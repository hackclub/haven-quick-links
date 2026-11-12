import "~/styles/globals.css";

import { type Metadata, type Viewport } from "next";
import { Darumadrop_One, Jua } from "next/font/google";

export const metadata: Metadata = {
  title: "Haven Quick Links",
  description: "Everything you need at Haven, Hack Club's game jam.",
  icons: [{ rel: "icon", url: "/favicon.png" }],
};

export const viewport: Viewport = { themeColor: "#ed5615" };

const display = Darumadrop_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-darumadrop",
});
const body = Jua({ weight: "400", subsets: ["latin"], variable: "--font-jua" });

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
