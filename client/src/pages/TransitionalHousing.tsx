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
  Home,
  ShieldCheck,
  Users,
  HeartHandshake,
  Compass,
  ArrowRight,
} from "lucide-react";

const headingStyle = { fontFamily: "'Playfair Display', serif" } as const;

const housingFeatures = [
  {
    icon: ShieldCheck,
    title: "Safe & Stable Environments",
    description:
      "Participants live in safe and stable transitional environments where they can rest, recover, and focus on what comes next without worrying about where they will sleep tonight.",
  },
  {
    icon: HeartHandshake,
    title: "Participant Dignity",
    description:
      "Every space is designed to protect participant dignity. People are treated with respect and care, never as a case number, throughout their time in the program.",
  },
  {
    icon: Home,
    title: "Support During the 180-Day Program",
    description:
      "Supportive housing is paired with the 180-day Mission Forward program, so participants have a steady home base while they pursue training, mentorship, and goal-setting.",
  },
  {
    icon: Compass,
    title: "Independent Living Preparation",
    description:
      "Day-to-day life skills, planning, and workforce readiness help participants prepare for independent living and a confident transition beyond the program.",
  },
];

export default function TransitionalHousingPage() {
  return (
    <SiteLayout
      title="Transitional Housing — Queen Ventures"
      description="Safe, stable transitional housing for aging-out foster youth and transitioning veterans during the 180-day Mission Forward program — supportive environments that protect dignity while participants build workforce readiness."
    >
      <PageHero
        eyebrow="Mission Forward Program"
        title="Transitional Housing Facilities"
        description="Queen Ventures provides safe, stable transitional housing for aging-out foster youth and transitioning veterans during the 180-day program — supportive environments that protect participant dignity while they build workforce readiness and prepare for independent living."
      />

      {/* Safe, Stable, Supportive */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container">
          <div className="max-w-3xl">
            <h2
              className="text-3xl md:text-4xl font-bold text-foreground mb-6"
              style={headingStyle}
            >
              Safe, Stable, Supportive
            </h2>
            <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
              <p>
                Housing is the foundation of everything we do. Before a young
                person aging out of foster care or a veteran in transition can
                focus on training, mentorship, or planning their future, they
                need a safe and stable place to call home. Supportive housing
                removes that uncertainty so participants can put their energy
                where it matters most.
              </p>
              <p>
                Our transitional environments give participants a dignified
                place to live during the 180-day program. With the basics
                secured, participants can engage fully in workforce readiness,
                build relationships with mentors, and map out the steps toward
                independent living — one stable day at a time.
              </p>
            </div>
            <ProgramDisclaimer className="mt-8" />
          </div>
        </div>
      </section>

      {/* What Our Housing Provides */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl mb-12">
            <h2
              className="text-3xl md:text-4xl font-bold text-foreground mb-6"
              style={headingStyle}
            >
              What Our Housing Provides
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Supportive transitional housing is about far more than a roof. It
              is a steady base that protects dignity and prepares participants
              for the future.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {housingFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title}>
                  <CardHeader>
                    <Icon
                      className="h-8 w-8 text-primary mb-2"
                      aria-hidden="true"
                    />
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                    <CardDescription className="text-base leading-relaxed">
                      {feature.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Who It Serves */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container">
          <div className="max-w-3xl">
            <h2
              className="text-3xl md:text-4xl font-bold text-foreground mb-6"
              style={headingStyle}
            >
              Who It Serves
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              Transitional housing support is offered to the people at the heart
              of our mission: foster youth aging out of care and transitioning
              veterans. These are pivotal moments, and a safe and stable place
              to live can change the entire trajectory of what comes next.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              <Users
                className="inline-block h-5 w-5 text-primary mr-2 align-text-bottom"
                aria-hidden="true"
              />
              Learn more about the communities we walk alongside and how we
              support them.
            </p>
            <Button asChild variant="outline">
              <Link href="/who-we-serve">
                Who We Serve
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* How to Apply for Housing Support */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl">
            <h2
              className="text-3xl md:text-4xl font-bold text-foreground mb-6"
              style={headingStyle}
            >
              How to Apply for Housing Support
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              Transitional housing is part of the broader Mission Forward
              program rather than a standalone service. Participants who join
              the 180-day program may receive supportive housing alongside
              mentorship, training, and workforce readiness.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Eligibility requirements and availability apply, and placement is
              never guaranteed. We work with each applicant individually to
              understand their situation and what support may be possible.
            </p>
            <ProgramDisclaimer className="mb-8" />
            <Button asChild>
              <Link href="/apply">
                Apply for Support
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container">
          <div className="max-w-3xl">
            <h2
              className="text-3xl md:text-4xl font-bold text-foreground mb-6"
              style={headingStyle}
            >
              Help Us Keep the Doors Open
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Safe and stable transitional housing is only possible because of a
              community that believes in second chances. Your support helps
              protect participant dignity and prepare more foster youth and
              veterans for independent living.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg">
                <Link href="/donate">
                  <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                  Donate
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/volunteer">
                  <Users className="h-5 w-5" aria-hidden="true" />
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
