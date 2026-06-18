import { SiteLayout } from "@/components/SiteLayout";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Link } from "wouter";
import { Users, Briefcase, BookOpen, Building2, Mail, Heart } from "lucide-react";
import { ORG } from "@/const";

const headingFont = { fontFamily: "'Playfair Display', serif" } as const;

const ways = [
  {
    icon: Users,
    title: "Become a Mentor",
    description:
      "Share your experience one-on-one with a participant. Mentors offer guidance, encouragement, and a steady, caring presence during a pivotal season of life.",
  },
  {
    icon: BookOpen,
    title: "Lead a Workshop",
    description:
      "Teach a skill — résumé writing, interviewing, financial literacy, or an area of your professional expertise — to a small group of participants.",
  },
  {
    icon: Briefcase,
    title: "Offer Career Support",
    description:
      "Conduct mock interviews, review work samples, or open doors to job-shadowing and apprenticeship opportunities at your workplace.",
  },
  {
    icon: Building2,
    title: "Partner as an Organization",
    description:
      "Employers, technology providers, and community groups can hire graduates, host applied projects, or sponsor program needs.",
  },
];

export default function VolunteerPage() {
  const mailto = `mailto:${ORG.email}?subject=${encodeURIComponent("Volunteer / Mentorship Interest")}`;

  return (
    <SiteLayout
      title="Volunteer & Mentorship — Queen Ventures"
      description="Volunteer as a mentor, lead a workshop, offer career support, or partner with Queen Ventures to help foster youth and veterans."
    >
      <PageHero
        eyebrow="Get Involved"
        title="Volunteer & Mentorship"
        description="Our participants thrive when caring people walk alongside them. There are many ways to share your time, skills, and encouragement."
      />

      <section className="py-16 md:py-20 bg-background">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12" style={headingFont}>
            Ways to Help
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {ways.map((way) => {
              const Icon = way.icon;
              return (
                <Card key={way.title} className="h-full">
                  <CardHeader>
                    <div
                      className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10"
                      aria-hidden="true"
                    >
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>{way.title}</CardTitle>
                    <CardDescription>{way.description}</CardDescription>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6" style={headingFont}>
              Ready to Volunteer?
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Tell us a little about yourself and how you'd like to help, and a member of our
              team will be in touch with next steps.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild>
                <a href={mailto}>
                  <Mail className="h-4 w-4 mr-2" aria-hidden="true" />
                  Email Us to Volunteer
                </a>
              </Button>
              <Button asChild variant="outline">
                <Link href="/donate">
                  <Heart className="h-4 w-4 mr-2" aria-hidden="true" />
                  Donate Instead
                </Link>
              </Button>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              Prefer to reach us directly? Email{" "}
              <a href={`mailto:${ORG.email}`} className="font-semibold text-primary hover:underline">
                {ORG.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
