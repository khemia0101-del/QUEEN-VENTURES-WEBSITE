import { Button } from "@/components/ui/button";
import { SiteLayout } from "@/components/SiteLayout";
import { AlertCircle, Home } from "lucide-react";
import { Link } from "wouter";

export default function NotFound() {
  return (
    <SiteLayout title="Page Not Found — Queen Ventures">
      <section className="py-20 md:py-28 bg-background">
        <div className="container">
          <div className="mx-auto max-w-lg text-center">
            <div className="mb-6 flex justify-center" aria-hidden="true">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <AlertCircle className="h-8 w-8 text-primary" />
              </div>
            </div>
            <h1
              className="text-4xl md:text-5xl font-bold text-foreground mb-3"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Page Not Found
            </h1>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Sorry, the page you are looking for doesn't exist. It may have been moved or
              renamed. Let's get you back on track.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button asChild>
                <Link href="/">
                  <Home className="h-4 w-4 mr-2" aria-hidden="true" />
                  Go Home
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
