import type { Metadata } from "next";
import { JetBrains_Mono, Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n/context";
import { ThemeProvider } from "@/lib/theme/context";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { AppShellRouter } from "@/components/navigation/AppShellRouter";

/**
 * Unified Editorial Typography System (Master Prompt 05)
 *
 * - Display & Headings: Playfair Display (600, 700, normal + italic)
 * - Body & Interface:   Manrope (400, 500, 600, 700)
 * - Archival Metadata:  JetBrains Mono (400, 500, 600 — catalog IDs & dates)
 */
const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://rmkarchive.org";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "The Kwankwaso Legacy — Digital Historical Archive",
    template: "%s | The Kwankwaso Legacy",
  },
  description:
    "Documenting the journey, projects, programmes, and public contributions across decades of public service in Kano State and Nigeria.",
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [
      { url: "/apple-icon.png", type: "image/png", sizes: "180x180" },
    ],
  },
  openGraph: {
    title: "The Kwankwaso Legacy — Digital Historical Archive",
    description:
      "Explore 234 canonical projects, programmes, and public activities across 19 active controlled sectors, all 44 Kano LGAs, primary sources, and historical milestones.",
    type: "website",
    locale: "en_NG",
    siteName: "The Kwankwaso Legacy — Digital Historical Archive",
    images: [
      {
        url: "/brand/kwankwaso-legacy-og.png",
        width: 1200,
        height: 630,
        alt: "The Kwankwaso Legacy — Digital Historical Archive",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Kwankwaso Legacy — Digital Historical Archive",
    description:
      "Documenting 234 canonical projects, programmes, and public activities across 19 sectors and all 44 Kano LGAs.",
    images: ["/brand/kwankwaso-legacy-og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      data-theme="light"
      suppressHydrationWarning
      className={`${playfairDisplay.variable} ${manrope.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-surface-warm text-ink antialiased selection:bg-brand-light selection:text-brand-deep">
        <ThemeProvider>
          <MotionProvider>
            <LanguageProvider>
              <AppShellRouter>{children}</AppShellRouter>
            </LanguageProvider>
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
