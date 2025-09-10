import type { Metadata } from "next";
// 1. Import the font
import { Poppins } from "next/font/google";
import "./globals.css";

// 2. Import our new Header and Footer
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// 3. Initialize the font with desired weights
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "Ramkrushna Boys Hostel | Your Home Away From Home",
  description: "We provide a secure, clean, and friendly environment for students.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="!scroll-smooth">
      <head>
        <link 
          rel="stylesheet" 
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" 
          integrity="sha512-SnH5WK+bZxgPHs44uWIX+LLJAJ9/2PkPKZ5QiAj6Ta86w+fsb2TkcmfRyVX3pBnMFcV7oQPJkl9QevSCWr3W6A==" 
          crossOrigin="anonymous" 
          referrerPolicy="no-referrer" />
      </head>

      <body className={`${poppins.className} bg-slate-50 text-slate-800`}>
        <Header />
          {children}
        <Footer />
      </body>
    </html>
  );
}