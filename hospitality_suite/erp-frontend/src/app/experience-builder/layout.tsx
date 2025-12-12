import React from 'react';

export default function ExperienceBuilderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // This layout removes the sidebar for a full-screen experience
  return (
    <div className="w-full h-full">
      {children}
    </div>
  );
}

