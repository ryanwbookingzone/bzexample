import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AutoDesk AI - Desktop Automation Agent",
  description: "AI-powered desktop automation with voice control and visual context",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-zinc-950 text-zinc-100 min-h-screen">
        {children}
      </body>
    </html>
  );
}
