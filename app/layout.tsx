"use client";

import './globals.css'
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactNode, useState } from 'react';

export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <html lang="id">
      <head>
        <title>Pemeriksaan Kesehatan Gratis</title>
        <meta name="description" content="Formulir Pendataan Peserta PKG" />
      </head>
      <body>
        <QueryClientProvider client={queryClient}>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            {children}
          </TooltipProvider>
        </QueryClientProvider>
      </body>
    </html>
  )
}
