import type { Metadata, Viewport } from "next";

import {
  Geist,
  Geist_Mono
} from "next/font/google";

import "./globals.css";

import { Toaster } from "react-hot-toast";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

// =========================================
// PWA METADATA
// =========================================

export const metadata: Metadata = {

  title: "MariLaund POS",

  description:
    "Aplikasi Laundry POS Modern",

  manifest: "/manifest.json",

  appleWebApp: {

    capable: true,

    statusBarStyle: "default",

    title: "MariLaund POS",

  },

  formatDetection: {

    telephone: false,

  },

  icons: {

    icon: [

      {
        url: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },

      {
        url: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },

    ],

    apple: "/icon-192.png",

  },

};

// =========================================
// VIEWPORT
// =========================================

export const viewport: Viewport = {

  themeColor: "#2563eb",

};

// =========================================
// ROOT
// =========================================

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (

    <html
      lang="id"
      className={`
        ${geistSans.variable}
        ${geistMono.variable}
      `}
    >

      <body
        className="
          min-h-screen
          bg-gray-100
          text-gray-800
          antialiased
        "
      >

        {children}

        <Toaster
          position="top-right"
          toastOptions={{

            duration: 2500,

            style: {

              borderRadius: "12px",

              background: "#fff",

              color: "#333",

              boxShadow:
                "0 4px 20px rgba(0,0,0,0.08)",

            },

          }}
        />

      </body>

    </html>
  );
}