import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PhD Leadership Impact Hub",
  description:
    "Compliance engine mapping PhD student activities to UK KEF and REF reporting standards.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased bg-background text-foreground min-h-screen`}
      >
        {/* ── Top Navigation Bar ── */}
        <nav className="sticky top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-xl">
          <div className="mx-auto flex h-14 max-w-screen-2xl items-center justify-between px-6">
            <div className="flex items-center gap-2">
              <div className="h-7 w-7 rounded-md bg-indigo-500 flex items-center justify-center">
                <span className="text-xs font-bold text-white">IH</span>
              </div>
              <span className="font-semibold text-sm tracking-tight">
                Impact Hub
              </span>
            </div>
            <div className="flex items-center gap-1">
              <Link
                href="/dean"
                className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground hover:bg-accent rounded-md transition-colors"
              >
                Dean&apos;s View
              </Link>
              <Link
                href="/student"
                className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground hover:bg-accent rounded-md transition-colors"
              >
                Student
              </Link>
              <Link
                href="/sponsor"
                className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground hover:bg-accent rounded-md transition-colors"
              >
                Sponsor
              </Link>
            </div>
          </div>
        </nav>

        <main className="mx-auto max-w-screen-2xl px-6 py-6">{children}</main>
      </body>
    </html>
  );
}
