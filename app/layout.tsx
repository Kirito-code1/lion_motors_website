import type { Metadata } from "next";
import "@fontsource/oswald/400.css";
import "@fontsource/oswald/500.css";
import "@fontsource/oswald/600.css";
import "@fontsource/oswald/700.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/600.css";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n/LanguageProvider";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "Lion Motors — Official Commercial Vehicle Dealer | Uzbekistan",
  description:
    "Premium commercial vehicles, certified servicing, and genuine spare parts — powering Uzbekistan's fleet since 2008.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col bg-ink text-paper antialiased">
        <LanguageProvider>
          {children}
          <GoogleAnalytics />
          <WhatsAppButton />
        </LanguageProvider>
      </body>
    </html>
  );
}
