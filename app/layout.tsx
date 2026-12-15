import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { ServiceWorkerRegister } from "@/components/ui/ServiceWorkerRegister";
import { ThemeProvider } from "@/lib/ThemeContext";
import { SidebarProvider } from "@/lib/SidebarContext";
import { SettingsHost } from "@/components/ui/settings/SettingsHost";
import { TimerAlarmHost } from "@/components/ui/TimerAlarmHost";
import { TopRightDock } from "@/components/ui/TopRightDock";
import { ThoughtPopupHost } from "@/components/thoughts/ThoughtPopupHost";
import { SITE_URL, SITE_NAME, SITE_TITLE, SITE_DESCRIPTION } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "NEET UG",
    "NEET study tracker",
    "NEET preparation",
    "NEET planner",
    "NCERT chapter tracker",
    "NEET question bank",
    "medical entrance exam prep",
  ],
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Study Tracker",
  },
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/icons/icon-192.png",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: SITE_NAME,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <ServiceWorkerRegister />
        <ThemeProvider>
            <SidebarProvider>
              {children}
              <SettingsHost />
              <TimerAlarmHost />
              <TopRightDock />
              <ThoughtPopupHost />
            </SidebarProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
