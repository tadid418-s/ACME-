import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LoadingScreen } from "./components/loading-screen";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FUDI Car Detailing",
  description: "Premium car detailing services with a clean, modern booking experience.",
};

const loaderInitScript = `
(function () {
  try {
    if (window.sessionStorage.getItem("fudi_loader_seen") === "1") {
      document.documentElement.classList.add("fudi-loader-skip");
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: loaderInitScript }} />
        <noscript>
          <style>{".fudi-loader{display:none !important;}"}</style>
        </noscript>
      </head>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <LoadingScreen />
        {children}
      </body>
    </html>
  );
}
