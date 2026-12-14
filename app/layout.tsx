import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { LanguageProvider } from "@/components/language-provider";
import Navbar from "@/components/navbar";
import BottomNav from "@/components/bottom-nav";
import Footer from "@/components/footer";
import CommandPalette from "@/components/command-palette";
import ScrollProgress from "@/components/scroll-progress";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lukman — Web Developer",
  description:
    "Portofolio resmi Lukman, Pengembang Web Full-Stack yang berspesialisasi dalam membangun aplikasi modern dan berkinerja tinggi.",
  keywords: [
    "Web Developer",
    "Full-Stack",
    "Frontend",
    "Backend",
    "React",
    "Laravel",
    "Next.js",
  ],
  authors: [{ name: "Lukman" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${jakarta.variable} ${inter.variable} scroll-smooth`}
    >
      <body className="bg-[#F8FAFC] dark:bg-black text-slate-900 dark:text-neutral-100 font-sans antialiased selection:bg-slate-800 selection:text-white dark:selection:bg-neutral-200 dark:selection:text-black pb-20 md:pb-0">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <LanguageProvider>
            <ScrollProgress />
            <CommandPalette />
            <Navbar />
            <main className="min-h-screen">{children}</main>
            <Footer />
            <BottomNav />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
