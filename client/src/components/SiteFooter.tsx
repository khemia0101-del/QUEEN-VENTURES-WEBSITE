import { Link } from "wouter";
import { APP_LOGO, ORG } from "@/const";

const footerLinks: { label: string; href: string }[] = [
  { label: "About", href: "/about" },
  { label: "Programs", href: "/programs" },
  { label: "Transitional Housing", href: "/transitional-housing" },
  { label: "AI Workforce Training", href: "/ai-workforce-training" },
  { label: "Who We Serve", href: "/who-we-serve" },
  { label: "Impact", href: "/impact" },
  { label: "Volunteer", href: "/volunteer" },
  { label: "Donate", href: "/donate" },
  { label: "Contact", href: "/contact" },
  { label: "Transparency & Governance", href: "/transparency" },
  { label: "Privacy Policy", href: "/privacy" },
];

/** Global footer with mission, EIN, and 501(c)(3) trust signals on every page. */
export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Mission + identity */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src={APP_LOGO}
                alt=""
                aria-hidden="true"
                className="h-10 w-10 brightness-0 invert"
              />
              <div>
                <div className="font-bold text-lg">{ORG.name}</div>
                <div className="text-sm text-background/70">{ORG.tagline}</div>
              </div>
            </div>
            <p className="text-sm text-background/70 leading-relaxed">
              Helping aging-out foster youth and transitioning veterans access housing
              stability, AI workforce training, mentorship, and career pathways through a
              180-day transitional support program.
            </p>
          </div>

          {/* Site links */}
          <nav aria-label="Footer">
            <h2 className="font-semibold mb-4">Explore</h2>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-background/70 hover:text-background transition-colors rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact + legal trust signals */}
          <div>
            <h2 className="font-semibold mb-4">Contact</h2>
            <address className="not-italic text-sm text-background/70 space-y-2">
              {ORG.addressLines.map((line) => (
                <div key={line}>{line}</div>
              ))}
              <div>
                <a
                  href={`mailto:${ORG.email}`}
                  className="hover:text-background transition-colors rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
                >
                  {ORG.email}
                </a>
              </div>
              <div className="pt-2 font-medium text-background/90">
                {ORG.tagline}
              </div>
              <div>EIN: {ORG.ein}</div>
            </address>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-background/20 text-sm text-background/60">
          © {ORG.foundedYear}–{currentYear} {ORG.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
