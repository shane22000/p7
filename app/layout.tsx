import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/ui/ui/navbar";

const fontSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Ma. Kianne Shane B. Vasquez | Portfolio",
  description: "Personal portfolio of Ma. Kianne Shane B. Vasquez — BSIT Student & Aspiring Software Developer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body
        className={`${fontSans.className} ${fontMono.variable} min-h-full flex flex-col bg-slate-50/70 dark:bg-zinc-950 text-foreground antialiased selection:bg-primary/15 selection:text-primary`}
      >
        {/* Top Navigation */}
        <Navbar />

        {/* Main Page Content */}
        <main className="flex-1 container mx-auto px-4 sm:px-6 py-10 md:py-14">
          {children}
        </main>

        {/* Clean Minimal Footer */}
        <footer className="border-t bg-background/80 backdrop-blur-sm py-6 mt-auto">
          <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-muted-foreground">
            <p>© {new Date().getFullYear()} Ma. Kianne Shane B. Vasquez. All rights reserved.</p>
            <p>Built with Next.js &amp; Tailwind CSS</p>
          </div>
        </footer>
      </body>
    </html>
  );
}