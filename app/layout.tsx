import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://revoada-viva-planos.alelomeu.chatgpt.site"),
  title: "Planos Revoada Viva",
  description: "Cuidado com a saúde para viver junto, com atenção especial ao acesso à psicologia.",
  openGraph: {
    title: "Planos Revoada Viva",
    description: "Cuidar de você fica mais leve quando a gente cuida junto.",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Revoada Viva — cuidar fica mais leve quando a gente cuida junto" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Planos Revoada Viva",
    description: "Cuidar de você fica mais leve quando a gente cuida junto.",
    images: ["/og.png"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
