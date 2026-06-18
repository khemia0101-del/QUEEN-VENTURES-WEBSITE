import { SiteLayout } from "@/components/SiteLayout";
import { PageHero } from "@/components/PageHero";
import { ProgramDisclaimer } from "@/components/ProgramDisclaimer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Link } from "wouter";
import { Bot, Workflow, Cloud, Briefcase, ArrowRight, Heart, HandHeart } from "lucide-react";

const headingFont = { fontFamily: "'Playfair Display', serif" } as const;

const skills = [
  {
    icon: Bot,
    title: "AI Tools & Applications",
    description:
      "Practical, hands-on use of modern AI tools to solve real tasks — from drafting and research to building simple assistants and agents.",
  },
  {
    icon: Workflow,
    title: "Workflow Automation",
    description:
      "Designing and streamlining everyday operational processes so small businesses and nonprofits can do more with less.",
  },
  {
    icon: Cloud,
    title: "Cloud Fundamentals",
    description:
      "Working knowledge of industry-standard cloud platforms — AWS, Microsoft Azure, and Google Cloud — that employers value.",
  },
  {
    icon: Briefcase,
    title: "Professional & Career Readiness",
    description:
      "Résumé building, interviewing, workplace communication, and the soft skills that turn training into employment.",
  },
];

export default function AIWorkforceTrainingPage() {
  return (
    <SiteLayout
      title="AI Workforce Training — Queen Ventures"
      description="Hands-on, applied AI workforce training that prepares aging-out foster youth and transitioning veterans for in-demand, AI-enabled careers."
    >
      <PageHero
        eyebrow="Career Readiness"
        title="AI Workforce Training"
        description="Hands-on, applied training that prepares aging-out foster youth and transitioning veterans for in-demand, AI-enabled careers — building real career readiness, not just theory."
      />

      <section className="py-16 md:py-20 bg-background">
        <div className="container">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6" style={headingFont}>
              Applied, Hands-On Learning
            </h2>
            <div className="space-y-5 text-lg text-muted-foreground leading-relaxed">
              <p>
                The fastest-growing roles in today's economy increasingly involve working
                alongside artificial intelligence. Our training meets that moment by teaching
                participants to use AI as a practical, everyday tool — not as abstract theory.
              </p>
              <p>
                Participants learn by doing. Throughout the program they build a collection of
                real work samples that demonstrate their skills to future employers, supported by
                mentors and instructors every step of the way.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12" style={headingFont}>
            What You'll Learn
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {skills.map((skill) => {
              const Icon = skill.icon;
              return (
                <Card key={skill.title} className="h-full">
                  <CardHeader>
                    <div
                      className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10"
                      aria-hidden="true"
                    >
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>{skill.title}</CardTitle>
                    <CardDescription>{skill.description}</CardDescription>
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
              Real-World Practice
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Beyond the classroom, participants apply their skills to supervised, real-world
              projects that build genuine, demonstrable experience and professional references.
              Paid apprenticeships are offered when available, giving participants a chance to
              practice in a true workplace setting.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6" style={headingFont}>
              Pathways After Training
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Training is only the beginning. Graduates receive job-placement support with
              partner employers, entrepreneurial training for those who want to start their own
              path, and continued mentorship as they step into their careers — all aimed at
              long-term economic mobility.
            </p>
            <ProgramDisclaimer />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-background">
        <div className="container">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6" style={headingFont}>
              How to Join
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              AI workforce training is part of our Mission Forward 180-day transitional support
              program, which combines housing, training, and mentorship into one pathway.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild>
                <Link href="/apply">
                  Apply for Support
                  <ArrowRight className="h-4 w-4 ml-2" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/programs">Explore the 180-Day Program</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6" style={headingFont}>
              Help Power This Training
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
