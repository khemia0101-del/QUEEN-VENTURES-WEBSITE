import { SiteLayout } from "@/components/SiteLayout";
import { PageHero } from "@/components/PageHero";
import { ORG } from "@/const";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Link } from "wouter";
import {
  Heart,
  Home,
  GraduationCap,
  Target,
  ShieldCheck,
  HandHeart,
  Users,
  Sparkles,
} from "lucide-react";

const headingFont = { fontFamily: "'Playfair Display', serif" } as const;

const values = [
  {
    icon: Heart,
    title: "Dignity",
    description:
      "We meet every participant with respect, recognizing their strengths and honoring the journey that brought them to our door.",
  },
  {
    icon: Home,
    title: "Stability",
    description:
      "Lasting change begins with a safe place to live. We help participants secure housing so they can focus on building their future.",
  },
  {
    icon: Sparkles,
    title: "Opportunity",
    description:
      "Through applied AI workforce training and career readiness, we open doors to skills and pathways that lead to economic mobility.",
  },
  {
    icon: Users,
    title: "Community",
    description:
      "No one should navigate transition alone. Mentors, volunteers, and partners surround each participant with lasting support.",
  },
];

const programs = [
  {
    icon: Home,
    title: "Transitional Housing",
    description:
      "Safe, stable housing and independent-living support during the most critical months of transition.",
    href: "/transitional-housing",
    linkLabel: "Explore transitional housing",
  },
  {
    icon: GraduationCap,
    title: "AI Workforce Training",
    description:
      "Hands-on, applied AI workforce training that builds in-demand, career-ready skills for today's workplaces.",
    href: "/ai-workforce-training",
    linkLabel: "Explore AI workforce training",
  },
  {
    icon: Target,
    title: "Mission Forward 180-Day Program",
    description:
      "Our integrated 180-day transitional support program weaving housing, training, and mentorship into one pathway.",
    href: "/programs",
    linkLabel: "Explore the 180-day program",
  },
  {
    icon: HandHeart,
    title: "Mentorship & Volunteering",
    description:
      "Caring mentors and volunteers walk alongside participants, sharing guidance, encouragement, and connection.",
    href: "/volunteer",
    linkLabel: "Explore mentorship and volunteering",
  },
];

export default function AboutPage() {
  return (
    <SiteLayout
      title="About Queen Ventures"
      description="Queen Ventures is a 501(c)(3) nonprofit helping aging-out foster youth and transitioning veterans access housing stability, applied AI workforce training, mentorship, and career pathways through a 180-day transitional support program."
    >
      <PageHero
        eyebrow="About Us"
        title="About Queen Ventures"
        description="Queen Ventures is a 501(c)(3) nonprofit helping aging-out foster youth and transitioning veterans access housing stability, applied AI workforce training, mentorship, and career pathways through a 180-day transitional support program."
      />

      {/* Our Story */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container">
          <div className="max-w-3xl">
            <h2
              className="text-3xl md:text-4xl font-bold text-foreground mb-6"
              style={headingFont}
            >
              Our Story
            </h2>
            <div className="space-y-5 text-lg text-muted-foreground leading-relaxed">
              <p>
                Queen Ventures was founded in {ORG.foundedYear} to serve two
                groups of people who often face a sudden cliff of support: young
                adults aging out of foster care and veterans transitioning back
                to civilian life. Both moments can be full of promise, yet too
                many people reach them without stable housing, a support network,
                or a clear path to a career.
              </p>
              <p>
                We exist to close that gap. As a nonprofit, our services are
                provided at no cost to the people we serve, funded through
                grants, charitable donations, and community partnerships. Every
                participant receives wraparound support designed to turn a
                difficult transition into a foundation for lasting independence.
              </p>
              <p>
                Our work was started by founder Jaaniyah Walker, whose vision
                continues to shape a program rooted in dignity, opportunity, and
                the belief that everyone deserves a real chance to build a
                stable future.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl">
            <h2
              className="text-3xl md:text-4xl font-bold text-foreground mb-6"
              style={headingFont}
            >
              Our Mission
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our mission is to help aging-out foster youth and transitioning
              veterans achieve long-term economic mobility by pairing housing
              stability with applied AI workforce training and dedicated
              mentorship. We believe that when a safe home, career-ready skills,
              and a caring community come together, people are empowered to move
              from surviving a transition to thriving well beyond it.
            </p>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container">
          <h2
            className="text-3xl md:text-4xl font-bold text-foreground mb-6"
            style={headingFont}
          >
            Our Values
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl mb-12">
            These values guide every decision we make and every relationship we
            build with the people we serve.
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <Card key={value.title} className="h-full">
                  <CardHeader>
                    <div
                      className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10"
                      aria-hidden="true"
                    >
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>{value.title}</CardTitle>
                    <CardDescription>{value.description}</CardDescription>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container">
          <h2
            className="text-3xl md:text-4xl font-bold text-foreground mb-6"
            style={headingFont}
          >
            What We Do
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl mb-12">
            Our programs work together as one connected pathway, supporting each
            participant from their first day of housing through career
            readiness.
          </p>
          <div className="grid gap-6 sm:grid-cols-2">
            {programs.map((program) => {
              const Icon = program.icon;
              return (
                <Card key={program.title} className="h-full">
                  <CardHeader>
                    <div
                      className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10"
                      aria-hidden="true"
                    >
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>{program.title}</CardTitle>
                    <CardDescription>{program.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Link
                      href={program.href}
                      className="text-sm font-semibold text-primary hover:underline"
                    >
                      {program.linkLabel}
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trust block */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container">
          <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-muted/30 p-8 text-center">
            <div
              className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10"
              aria-hidden="true"
            >
              <ShieldCheck className="h-6 w-6 text-primary" />
            </div>
            <h2
              className="text-2xl md:text-3xl font-bold text-foreground mb-3"
              style={headingFont}
            >
              Accountable & Transparent
            </h2>
            <p className="text-base font-semibold text-foreground">
              {ORG.tagline}
            </p>
            <p className="mt-1 text-muted-foreground">EIN: {ORG.ein}</p>
            <div className="mt-6">
              <Link
                href="/transparency"
                className="text-sm font-semibold text-primary hover:underline"
              >
                Transparency &amp; Governance
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h2
              className="text-3xl md:text-4xl font-bold text-foreground mb-6"
              style={headingFont}
            >
              Join Us in Building Stable Futures
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Whether you give or get involved, your support helps foster youth
              and veterans find housing, gain career-ready skills, and step into
              a future full of opportunity.
            </p>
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
