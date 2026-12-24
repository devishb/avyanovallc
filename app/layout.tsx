import type { Metadata } from "next";
// @ts-ignore Next.js handles this stylesheet import at runtime.
import "./globals.css";
export const metadata: Metadata = {
  title: "AvyaNova | Ideas to Impact.",
  description: "Software engineering and IT consulting for modern businesses.",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon.png", type: "image/png", sizes: "128x128" },
    ],
  },
};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
