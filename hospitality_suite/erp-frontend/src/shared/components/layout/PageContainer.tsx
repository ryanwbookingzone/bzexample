import { ReactNode } from "react";

interface PageContainerProps {
  children: ReactNode;
  maxWidth?: "sm" | "md" | "lg" | "xl" | "2xl" | "full";
}

export function PageContainer({ children, maxWidth = "full" }: PageContainerProps) {
  const maxWidthClass = {
    sm: "max-w-3xl",
    md: "max-w-5xl",
    lg: "max-w-7xl",
    xl: "max-w-[1400px]",
    "2xl": "max-w-[1600px]",
    full: "max-w-full",
  }[maxWidth];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className={`mx-auto ${maxWidthClass}`}>
        {children}
      </div>
    </div>
  );
}

