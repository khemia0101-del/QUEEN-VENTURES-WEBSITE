import { MissionForwardApplicationForm } from "@/components/MissionForwardApplicationForm";
import { SiteLayout } from "@/components/SiteLayout";
import { PageHero } from "@/components/PageHero";
import { ProgramDisclaimer } from "@/components/ProgramDisclaimer";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Home, GraduationCap, Users } from "lucide-react";

const eligibility = [
  {
    icon: Users,
    title: "Who Can Apply",
    description:
      "Young adults aging out of foster care and veterans transitioning to civilian life who are ready to commit to the 180-day program.",
  },
  {
    icon: Home,
    title: "What's Included",
    description:
      "Transitional housing, applied AI workforce training, mentorship, and independent-living preparation — at no cost to participants.",
  },
  {
    icon: GraduationCap,
    title: "What We Look For",
    description:
      "A commitment to learning and growth. No prior tech experience is required — we meet you where you are.",
  },
];

export default function MissionForwardApplyPage() {
  return (
    <SiteLayout
      title="Apply for Support — Queen Ventures"
      description="Apply to Mission Forward, Queen Ventures' 180-day transitional support program for aging-out foster youth and transitioning veterans."
    >
      <PageHero
        eyebrow="Apply for Support"
        title="Apply to Mission Forward"
        description="Take the first step toward stable housing, career-ready skills, and a supportive community through our 180-day transitional support program."
      />

      <section className="py-16 md:py-20 bg-background">
        <div className="container">
          <div className="grid gap-6 md:grid-cols-3 mb-12">
            {eligibility.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title} className="h-full">
                  <CardHeader>
                    <div
                      className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10"
                      aria-hidden="true"
                    >
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>{item.title}</CardTitle>
                    <CardDescription>{item.description}</CardDescription>
                  </CardHeader>
                </Card>
              );
            })}
          </div>

          <div className="max-w-3xl mx-auto mb-10">
            <ProgramDisclaimer />
          </div>

          <MissionForwardApplicationForm />

          <div className="mt-12 text-center text-sm text-muted-foreground max-w-2xl mx-auto">
            <p>
              By submitting this application, you acknowledge that you have read and understand
              the Mission Forward program requirements. We review applications on a rolling basis
              and will contact you within 2–3 weeks. Acceptance depends on eligibility and
              availability.
            </p>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
