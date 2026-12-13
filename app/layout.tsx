import type { Metadata } from "next"
import localFont from "next/font/local"
import "./globals.css"
const title = localFont({ src: "./bodoni.woff2", variable: "--title" })
const mono = localFont({ src: "./plex.woff2", variable: "--mono" })
const book = localFont({
  src: [
    { path: "./bitter.woff2", style: "normal" },
    { path: "./bitter-italic.woff2", style: "italic" },
  ],
  variable: "--book",
})
export const viewport = { themeColor: "#0e171b", colorScheme: "dark" }
export const metadata: Metadata = {
  title: "PRUMADA — A spatial mystery",
  description: "One last night inside Edifício Véspera, São Paulo. A mystery in seven chapters.",
}
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={mono.variable + " " + book.variable + " " + title.variable}>
      <body>{children}</body>
    </html>
  )
}
