import { SiteLayout } from "@/components/SiteLayout";
import { PageHero } from "@/components/PageHero";
import { ProgramDisclaimer } from "@/components/ProgramDisclaimer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Link } from "wouter";
import { Home, GraduationCap, Users, Compass, Heart, HandHeart } from "lucide-react";

const headingFont = { fontFamily: "'Playfair Display', serif" } as const;

const focusAreas = [
  {
    icon: Home,
    title: "Housing Stability",
    description:
      "Every participant begins with safe, stable transitional housing — the foundation that makes everything else possible.",
  },
  {
    icon: GraduationCap,
    title: "Career Readiness",
    description:
      "Applied AI workforce training and professional development build in-demand, transferable skills.",
  },
  {
    icon: Users,
    title: "Mentorship",
    description:
      "One-on-one mentorship surrounds each participant with guidance and encouragement.",
  },
  {
    icon: Compass,
    title: "Independent Living",
    description:
      "Life-skills coaching prepares participants to sustain stability long after the program ends.",
  },
];

export default function ImpactPage() {
  return (
    <SiteLayout
      title="Our Impact — Queen Ventures"
      description="How Queen Ventures measures its charitable impact helping foster youth and veterans achieve housing stability and economic mobility."
    >
      <PageHero
        eyebrow="Our Impact"
        title="Measuring What Matters"
        description="We are an early-stage nonprofit committed to transparency. Here is how we think about impact and the outcomes we work toward for every participant."
      />

      <section className="py-16 md:py-20 bg-background">
        <div className="container">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6" style={headingFont}>
              A Foundation Built on Outcomes
            </h2>
            <div className="space-y-5 text-lg text-muted-foreground leading-relaxed">
              <p>
                Founded in 2023, Queen Ventures is building its programs around clear,
                people-centered outcomes rather than vanity metrics. Our goal is simple: help
                each participant leave the program with stable housing, career-ready skills,
                and a supportive network.
              </p>
              <p>
                As our programs grow, we are committed to reporting our results honestly —
                including what we are still learning and improving.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12" style={headingFont}>
            The Outcomes We Work Toward
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {focusAreas.map((area) => {
              const Icon = area.icon;
              return (
                <Card key={area.title} className="h-full">
                  <CardHeader>
                    <div
                      className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10"
                      aria-hidden="true"
                    >
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>{area.title}</CardTitle>
                    <CardDescription>{area.description}</CardDescription>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-background">
        <div className="container">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6" style={headingFont}>
              How Donations Are Used
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Charitable donations directly fund transitional housing, AI workforce training,
              mentorship, and the wraparound services that help participants prepare for
              independent living. As a nonprofit, all services are provided at no cost to the
              people we serve.
            </p>
            <ProgramDisclaimer />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6" style={headingFont}>
              Help Us Grow Our Impact
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
                <Link href="/donate">
                  <Heart className="h-4 w-4 mr-2" aria-hidden="true" />
                  Donate
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/volunteer">
                  <HandHeart className="h-4 w-4 mr-2" aria-hidden="true" />
                  Volunteer
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
