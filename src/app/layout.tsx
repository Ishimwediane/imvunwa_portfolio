import type { Metadata } from "next";
import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "IMVUNWA Business Group Ltd.",
  description:
    "Construction, renovation, manufacturing, design solutions in Rwanda. Painting, flooring, signage, lighting, carpentry, welding.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}> 
        <header className="w-full border-b border-black/10 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-30">
          <div className="w-full px-4 md:px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Image src="/image/logo.jpg" alt="IMVUNWA logo" width={32} height={32} className="rounded-full object-cover" />
              <span className="font-semibold tracking-tight text-[18px]" style={{color: "var(--brand-dark)"}}>IMVUNWA</span>
            </div>
            <nav className="hidden sm:flex items-center gap-6 text-sm">
              <a href="#about" className="hover:opacity-80">About</a>
              <a href="#services" className="hover:opacity-80">Services</a>
              <a href="#portfolio" className="hover:opacity-80">Portfolio</a>
              <a href="#team" className="hover:opacity-80">Team</a>
              <a href="#contact" className="hover:opacity-80">Contact</a>
            </nav>
            <a href="#contact" className="inline-flex items-center rounded-md px-4 py-2 text-sm font-medium text-white" style={{backgroundColor: "var(--brand-orange)"}}>Get Quote</a>
          </div>
        </header>

        <main className="w-full max-w-none m-0">{children}</main>

        <footer className="mt-16 border-t border-black/10 bg-white">
          <div className="w-full px-4 md:px-6 py-8 text-sm text-[#333333]/80">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <p>© {new Date().getFullYear()} IMVUNWA Business Group Ltd.</p>
              <p>
                Bugesera, Rwanda · <a href="mailto:imvunwabusinessgroup@gmail.com" className="underline">imvunwabusinessgroup@gmail.com</a> · +250 787 782 226
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
