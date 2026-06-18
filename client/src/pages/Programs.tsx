import { SiteLayout } from "@/components/SiteLayout";
import { PageHero } from "@/components/PageHero";
import { ProgramDisclaimer } from "@/components/ProgramDisclaimer";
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
  Cpu,
  Workflow,
  Cloud,
  GraduationCap,
  Home,
  Rocket,
  Users,
  ArrowRight,
  HeartHandshake,
} from "lucide-react";

const trainingPillars = [
  {
    icon: Cpu,
    title: "AI Tools & Applied Implementation",
    description:
      "Hands-on practice with today's AI tools, focused on real tasks participants can apply in the workplace from day one.",
  },
  {
    icon: Workflow,
    title: "Workflow Automation",
    description:
      "Learn to streamline repetitive work and build practical automations that make teams more efficient.",
  },
  {
    icon: Cloud,
    title: "Cloud Fundamentals",
    description:
      "Foundational skills across AWS, Azure, and Google Cloud to prepare for in-demand, entry-level technology roles.",
  },
  {
    icon: GraduationCap,
    title: "Career Readiness & Professional Development",
    description:
      "Resume building, interviewing, workplace communication, and the professional habits that support long-term economic mobility.",
  },
];

const phaseOne = [
  "Move-in to safe transitional housing",
  "Cloud computing fundamentals",
  "Applied AI tools & workflow automation training",
  "Financial literacy & personal credit education",
  "Life skills & professional development",
  "Mentorship & coaching",
];

const phaseTwo = [
  "Advanced technical skills & specialization",
  "Entrepreneurial training & career planning",
  "Job-placement support with partner employers",
  "Paid apprenticeships, when available",
  "Micro-grants for eligible program graduates",
  "Independent living preparation",
];

export default function ProgramsPage() {
  return (
    <SiteLayout
      title="Mission Forward 180-Day Program — Queen Ventures"
      description="Mission Forward pairs stable transitional housing with applied AI workforce training and mentorship for aging-out foster youth and transitioning veterans."
    >
      <PageHero
        eyebrow="Our Flagship Program"
        title="Mission Forward: A 180-Day Transitional Support Program"
        description="Mission Forward pairs stable transitional housing with applied AI workforce training and mentorship for aging-out foster youth and transitioning veterans."
      />

      {/* How It Works */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container">
          <div className="max-w-3xl">
            <h2
              className="text-3xl md:text-4xl font-bold text-foreground mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              How It Works
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Mission Forward is a 180-day, two-phase program that combines stable
              transitional housing with practical, technology-focused workforce
              training and one-on-one mentorship. Participants build the skills,
              confidence, and support network they need to move toward steady
              employment and independent living. Every element is delivered as
              charitable workforce development, designed to expand economic
              mobility for people navigating major life transitions.
            </p>
          </div>
        </div>
      </section>

      {/* Core Training Pillars */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container">
          <h2
            className="text-3xl md:text-4xl font-bold text-foreground mb-6"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Core Training Pillars
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl mb-10">
            Training is organized around four pillars that prepare participants for
            entry-level roles in a technology-driven economy.
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {trainingPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <Card key={pillar.title} className="h-full">
                  <CardHeader>
                    <Icon
                      className="h-8 w-8 text-primary mb-2"
                      aria-hidden="true"
                    />
                    <CardTitle>{pillar.title}</CardTitle>
                    <CardDescription>{pillar.description}</CardDescription>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Two-Phase Structure */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container">
          <h2
            className="text-3xl md:text-4xl font-bold text-foreground mb-6"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Two-Phase Structure
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl mb-10">
            The program is delivered in two phases over 180 days, building from a
            stable foundation toward launch and independence.
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="h-full">
              <CardHeader>
                <Home className="h-8 w-8 text-primary mb-2" aria-hidden="true" />
                <CardTitle>Phase 1: Foundation (Days 1–90)</CardTitle>
                <CardDescription>
                  Establishing stability and core skills.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {phaseOne.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-muted-foreground"
                    >
                      <ArrowRight
                        className="mt-1 h-4 w-4 flex-shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="h-full">
              <CardHeader>
                <Rocket
                  className="h-8 w-8 text-primary mb-2"
                  aria-hidden="true"
                />
                <CardTitle>Phase 2: Launch (Days 91–180)</CardTitle>
                <CardDescription>
                  Specializing, placing, and preparing for independence.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {phaseTwo.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-muted-foreground"
                    >
                      <ArrowRight
                        className="mt-1 h-4 w-4 flex-shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          <ProgramDisclaimer className="mt-10 max-w-3xl" />
        </div>
      </section>

      {/* Who Can Apply */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl">
            <h2
              className="text-3xl md:text-4xl font-bold text-foreground mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Who Can Apply
            </h2>
            <div className="space-y-4 mb-8">
              <p className="flex items-start gap-2 text-lg text-muted-foreground leading-relaxed">
                <Users
                  className="mt-1.5 h-5 w-5 flex-shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span>
                  Mission Forward serves aging-out foster youth and transitioning
                  veterans who are working to build stability and a path to
                  meaningful employment.
                </span>
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Eligibility requirements and available funding determine
                participation. Submitting an application does not guarantee
                acceptance or any specific benefit.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg">
                <Link href="/apply">Apply for Support</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/who-we-serve">Learn Who We Serve</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <HeartHandshake
              className="mx-auto h-10 w-10 text-primary mb-4"
              aria-hidden="true"
            />
            <h2
              className="text-3xl md:text-4xl font-bold text-foreground mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Help Move Mission Forward
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Whether you are ready to apply or want to support our work, you can
              help expand economic mobility for foster youth and veterans in
              transition.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button asChild size="lg">
                <Link href="/apply">Apply for Support</Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="/donate">Donate</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
