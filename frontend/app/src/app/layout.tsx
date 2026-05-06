import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import { AppSidebar } from "@/components/layout/app-sidebar";
import { TopNav } from "@/components/layout/top-nav";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Job Leads",
  description: "A Career Relationship Management app for job seekers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="flex min-h-screen bg-muted/30">
          <AppSidebar />

          <div className="flex min-h-screen min-w-0 flex-1 flex-col">
            <TopNav />

            <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8">
              <div className="w-full max-w-none">{children}</div>
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}