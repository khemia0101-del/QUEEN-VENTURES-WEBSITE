import type { ReactNode } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { AIChatWidget } from "@/components/AIChatWidget";
import { SEO } from "@/components/SEO";
import { StructuredData } from "@/components/StructuredData";

interface SiteLayoutProps {
  children: ReactNode;
  /** Page-specific <title>. */
  title?: string;
  /** Page-specific meta description. */
  description?: string;
}

/**
 * Standard wrapper for public pages: skip link, global header/footer,
 * SEO + structured data, and the support chat widget.
 */
export function SiteLayout({ children, title, description }: SiteLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <SEO title={title} description={description} />
      <StructuredData />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main-content" className="flex-1 pt-16">
        {children}
      </main>
      <SiteFooter />
      <AIChatWidget />
    </div>
  );
}
