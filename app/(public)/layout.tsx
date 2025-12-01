"use client";

import { SiteHeader } from "@/components/site-header";
import { useState, useEffect } from "react";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Return static layout during hydration to avoid mismatches
  if (!isClient) {
    return (
      <div className="flex flex-col min-h-screen">
        <SiteHeader />
        <main className="flex-grow">
          {children}
        </main>
      </div>
    );
  }

  // Return animated layout on client
  return (
    <div className="flex flex-col min-h-screen" suppressHydrationWarning>
      <SiteHeader />
      <main className="flex-grow">
        {children}
      </main>
    </div>
  );
}