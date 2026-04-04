import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "RobbieBoy Studio",
    template: "%s · RobbieBoy Studio",
  },
  description:
    "Software experiments, product ideas, and build notes by Rob Stevenson.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="flex min-h-screen flex-col bg-zinc-950 font-sans text-zinc-100 antialiased">
        <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-zinc-950/85 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
            <Link
              href="/"
              className="text-sm font-semibold tracking-tight text-zinc-100 transition hover:text-sky-400"
            >
              RobbieBoy{" "}
              <span className="font-normal text-zinc-500">Studio</span>
            </Link>

            <nav className="flex flex-wrap justify-end gap-x-6 gap-y-2 text-sm text-zinc-400">
              <Link href="/projects" className="transition hover:text-zinc-100">
                Projects
              </Link>
              <Link href="/notes" className="transition hover:text-zinc-100">
                Notes
              </Link>
              <Link href="/now" className="transition hover:text-zinc-100">
                Now
              </Link>
              <Link href="/about" className="transition hover:text-zinc-100">
                About
              </Link>
              <Link href="/contact" className="transition hover:text-zinc-100">
                Contact
              </Link>
            </nav>
          </div>
        </header>

        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
