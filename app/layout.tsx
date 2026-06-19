import type { Metadata, Viewport } from "next";
import { SiteHeader } from "@/components/site-header";
import { getAudioBaseUrl } from "@/lib/audio-url";
import { Providers } from "./providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "猫猫冲按钮站",
  description: "一个轻量、好玩的中文声音按钮站",
  applicationName: "猫猫冲按钮站",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
  appleWebApp: {
    capable: true,
    title: "猫猫冲按钮站",
    statusBarStyle: "black-translucent",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#121212" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

const audioCdnBaseUrl = getAudioBaseUrl();
const shouldPreconnectAudioCdn = /^https?:\/\//.test(audioCdnBaseUrl);

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      {shouldPreconnectAudioCdn ? (
        <head>
          <link rel="preconnect" href={audioCdnBaseUrl} />
          <link rel="dns-prefetch" href={audioCdnBaseUrl} />
        </head>
      ) : null}
      <body>
        <div id="web_bg" aria-hidden="true" />
        <Providers>
          <div className="relative z-10 flex min-h-dvh flex-col">
            <SiteHeader />
            <main className="flex-1">{children}</main>
          </div>
        </Providers>
      </body>
    </html>
  );
}