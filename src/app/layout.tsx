import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TITAN | Engineered for Eternity",
  description: "Experience the timeless precision of TITAN. An original showcase of mechanical perfection, Swiss horology, and customized luxury timepieces.",
  keywords: ["Titan", "Luxury Watch", "Swiss Made", "Bespoke Timepieces", "Automatic Caliber"],
  openGraph: {
    title: "TITAN | Engineered for Eternity",
    description: "Experience the timeless precision of TITAN. An original showcase of mechanical perfection.",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-bg-dark text-text-primary font-sans selection:bg-gold/30 selection:text-white">
        {/* Film grain effect */}
        <div className="grain-overlay" />
        
        {children}
      </body>
    </html>
  );
}
