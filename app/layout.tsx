import type { Metadata } from "next";
// @ts-ignore Next.js handles this stylesheet import at runtime.
import "./globals.css";
export const metadata: Metadata = {title:"AvyaNova | Build. Modernize. Scale.",description:"Software engineering and IT consulting for modern businesses."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
