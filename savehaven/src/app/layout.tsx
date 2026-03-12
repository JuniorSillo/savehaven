import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ClientBody from "./ClientBody";
import Script from "next/script";
import { ThemeProvider } from "@/components/ui/theme-provider";
import {
  ClerkProvider,
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from '@clerk/nextjs'

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "SafeHaven SA - Support for GBV Survivors",
  description: "Creating a safer South Africa for survivors of abuse. Real-time safety features, community support, and resources for Gender-Based Violence survivors.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <head>
          <Script
            crossOrigin="anonymous"
            src="//unpkg.com/same-runtime/dist/index.global.js"
          />
        </head>
        <body suppressHydrationWarning className={`${inter.variable} antialiased`}>
          {/* Clerk Header - Top-right nav for auth */}
<header className="flex justify-end items-center p-4 gap-4 h-16 bg-background/80 backdrop-blur-sm">
  <SignedOut>
    <SignInButton>
      <button className="bg-primary text-white rounded-full font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 hover:bg-primary/90 cursor-pointer transition-colors">
        Sign In
      </button>
    </SignInButton>
    <SignUpButton>
      <button className="bg-primary text-white rounded-full font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 hover:bg-primary/90 cursor-pointer transition-colors">
        Sign Up
      </button>
    </SignUpButton>
  </SignedOut>
  <SignedIn>
    <UserButton />
  </SignedIn>
</header>
          <ThemeProvider defaultTheme="light" storageKey="safehaven-theme">
            <ClientBody>{children}</ClientBody>
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}