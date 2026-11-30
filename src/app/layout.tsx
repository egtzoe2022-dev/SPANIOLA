import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { cookies } from "next/headers";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { getCurrentUser, publicUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "MARTINTO — Learn Spanish from Arabic or English",
  description: "Premium offline-first Spanish learning for Arabic and English speakers. CEFR A1–C2 + Rioplatense.",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "MARTINTO" },
};

export const viewport: Viewport = {
  themeColor: "#5145cd",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const user = await getCurrentUser();
  const lang = (await cookies()).get("lingua_lang")?.value === "ar" ? "ar" : user?.nativeLang === "ar" ? "ar" : "en";
  return (
    <html lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}>
      <body className="antialiased">
        <Providers initialUser={user ? publicUser(user) : null}>{children}</Providers>
      </body>
    </html>
  );
}
