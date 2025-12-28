"use client";

import { usePathname } from "next/navigation";
import { ModernHeader } from "@/components/features/modern-header";
import { GlobalTourManager } from "@/components/features/global-tour-manager";

export function LayoutClient({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Pages that should not show the header
  const noHeaderPages = [
    "/login",
    "/pos",
    "/kds",
    "/cinema/seat-selection",
    "/bookings/new",
    "/bookings/new-multi",
    "/experience-builder",
  ];

  const showHeader = !noHeaderPages.includes(pathname);

  return (
    <>
      <GlobalTourManager />
      {showHeader && <ModernHeader />}
      <main className="flex-1 overflow-auto">{children}</main>
    </>
  );
}
