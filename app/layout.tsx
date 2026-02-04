import type { Metadata } from "next";
import { Orbitron } from "next/font/google";
import "./globals.css";

const geistSans = Orbitron({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nasa Apod",
  description: "Projeto para estudo: NextJs + Ts + Nasa API (voltado para arquitetura limpa)",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
      <body
        className={`${geistSans.className} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
