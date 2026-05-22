import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { AppProvider } from "@/context/AppContext";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "WhatsAss - CRM & Automação para WhatsApp",
  description: "Plataforma de CRM, central de atendimento e automação de fluxos com inteligência artificial integrada com Evolution API.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${manrope.className} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
