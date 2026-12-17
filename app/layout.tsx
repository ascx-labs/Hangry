import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Toaster } from "@/hangry/components/toast";
import PageTransition from "@/components/layout/page-transition";
import { pageMetadata, siteDescription, siteUrl } from "@/lib/seo";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  ...pageMetadata("/", "React UI Components & vgpu Shaders", siteDescription),
  metadataBase: new URL(siteUrl),
  title: {
    default: "React UI Components & vgpu Shaders | Hangry UI",
    template: "%s | Hangry UI",
  },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "dark",
        "h-full",
        "antialiased",
        geistSans.variable,
        geistMono.variable,
        "font-sans",
        inter.variable,
      )}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(() => {
          let theme;
          try { theme = localStorage.getItem("theme"); } catch {}
          const dark = theme === "dark" || (theme !== "light" && matchMedia("(prefers-color-scheme: dark)").matches);
          document.documentElement.classList.toggle("dark", dark);
          document.documentElement.style.colorScheme = dark ? "dark" : "light";
        })()`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        <PageTransition>{children}</PageTransition>
        <Toaster />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
