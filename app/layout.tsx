import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Desktop Automation Agent",
  description: "Control your Windows desktop with AI",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased h-screen overflow-hidden bg-zinc-950 text-zinc-100">
        {children}
      </body>
    </html>
  );
}

