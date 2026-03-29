import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Esportorium — Malaysia's MLBB Tournament Platform",
  description: "The tournament platform built for Mobile Legends organizers in Malaysia.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}