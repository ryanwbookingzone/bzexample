import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { CompleteSidebar } from "@/components/features/complete-sidebar";
import { QueryProvider } from "@/components/providers/query-provider";
import { SessionProvider } from "@/components/providers/session-provider";
import { SWRProvider } from "@/components/providers/swr-provider";
import { LayoutClient } from "./layout-client";
import { ToastProvider } from "@/shared/components/ui/toast";
// import "@/lib/axe-config"; // Accessibility testing in development - TEMPORARILY DISABLED

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Stadium Resort - Hospitality Management",
  description: "Modern hospitality management system with POS, reservations, and ERP features",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <SessionProvider>
          <QueryProvider>
            <SWRProvider>
              <ToastProvider />
              <div className="flex h-screen overflow-hidden bg-gray-50">
                <CompleteSidebar />
                <div className="flex flex-col flex-1 overflow-hidden">
                  <LayoutClient>{children}</LayoutClient>
                </div>
              </div>
            </SWRProvider>
          </QueryProvider>
        </SessionProvider>
      </body>
    </html>
  );
}

