import { SiteLayout } from "@/components/SiteLayout";
import { PageHero } from "@/components/PageHero";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "wouter";
import { ShieldCheck, FileText, Users, PiggyBank, Lock, Mail } from "lucide-react";
import { ORG } from "@/const";

const headingFont = { fontFamily: "'Playfair Display', serif" } as const;

export default function TransparencyPage() {
  return (
    <SiteLayout
      title="Transparency & Governance — Queen Ventures"
      description="Queen Ventures' 501(c)(3) status, EIN, leadership, governance, and how charitable donations are used."
    >
      <PageHero
        eyebrow="Accountability"
        title="Transparency & Governance"
        description="We are committed to operating with integrity and being accountable to the people we serve, our donors, and the public."
      />

      <section className="py-16 md:py-20 bg-background">
        <div className="container">
          <div className="grid gap-6 md:grid-cols-2">
            {/* 501c3 status */}
            <Card>
              <CardHeader>
                <div className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10" aria-hidden="true">
                  <ShieldCheck className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Nonprofit Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-muted-foreground">
                <p>
                  Queen Ventures is a {ORG.tagline.toLowerCase().replace("a ", "")} recognized as
                  tax-exempt under Section 501(c)(3) of the Internal Revenue Code.
                </p>
                <p className="font-semibold text-foreground">EIN: {ORG.ein}</p>
                <p>Founded {ORG.foundedYear} &middot; Incorporated in Delaware.</p>
              </CardContent>
            </Card>

            {/* IRS determination */}
            <Card>
              <CardHeader>
                <div className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10" aria-hidden="true">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>IRS Determination Letter</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-muted-foreground">
                <p>
                  Our IRS determination letter confirming 501(c)(3) status is available on
                  request. A downloadable copy will be posted here.
                </p>
                <p>
                  To request a copy in the meantime, email{" "}
                  <a href={`mailto:${ORG.email}`} className="font-semibold text-primary hover:underline">
                    {ORG.email}
                  </a>
                  .
                </p>
              </CardContent>
            </Card>

            {/* Leadership */}
            <Card>
              <CardHeader>
                <div className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10" aria-hidden="true">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Leadership & Governance</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-muted-foreground">
                <p>
                  Queen Ventures was founded by Jaaniyah Walker and is guided by a leadership
                  team and board responsible for the organization's mission, finances, and
                  oversight.
                </p>
                <p>
                  Detailed board and leadership biographies will be published here as our
                  governance documentation is finalized.
                </p>
              </CardContent>
            </Card>

            {/* Donation use */}
            <Card>
              <CardHeader>
                <div className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10" aria-hidden="true">
                  <PiggyBank className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>How Donations Are Used</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-muted-foreground">
                <p>
                  Charitable donations directly support transitional housing, AI workforce
                  training, mentorship, and the wraparound services that help foster youth and
                  veterans prepare for independent living.
                </p>
                <p>All services are provided at no cost to the people we serve.</p>
              </CardContent>
            </Card>
          </div>

          {/* Privacy + contact row */}
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <div className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10" aria-hidden="true">
                  <Lock className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Privacy</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                <p>
                  We respect the privacy of participants, donors, and website visitors. Read our{" "}
                  <Link href="/privacy" className="font-semibold text-primary hover:underline">
                    Privacy Policy
                  </Link>{" "}
                  to learn how we handle information.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10" aria-hidden="true">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Contact</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                <address className="not-italic space-y-1">
                  {ORG.addressLines.map((line) => (
                    <div key={line}>{line}</div>
                  ))}
                  <div>
                    <a href={`mailto:${ORG.email}`} className="font-semibold text-primary hover:underline">
                      {ORG.email}
                    </a>
                  </div>
                </address>
              </CardContent>
            </Card>
          </div>

          <p className="mt-10 text-center text-sm text-muted-foreground">
            Have a governance or financial question?{" "}
            <Link href="/contact" className="font-semibold text-primary hover:underline">
              Contact us
            </Link>
            .
          </p>
        </div>
      </section>
    </SiteLayout>
  );
}
