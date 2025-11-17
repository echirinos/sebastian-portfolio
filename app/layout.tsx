import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sebastian Chirinos | Aspiring Code Compliance Officer & Home Inspector",
  description: "Detail-oriented professional with experience in inspections, safety, documentation, and public-facing customer service. Based in Miami, FL.",
  keywords: ["Sebastian Chirinos", "Home Inspector", "Code Compliance", "Miami", "Florida"],
  authors: [{ name: "Sebastian Chirinos" }],
  openGraph: {
    title: "Sebastian Chirinos | Aspiring Code Compliance Officer & Home Inspector",
    description: "Detail-oriented professional with experience in inspections, safety, documentation, and public-facing customer service.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sebastian Chirinos | Aspiring Code Compliance Officer & Home Inspector",
    description: "Detail-oriented professional with experience in inspections, safety, documentation, and public-facing customer service.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased`}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
