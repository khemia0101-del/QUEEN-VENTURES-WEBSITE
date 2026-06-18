import { SiteLayout } from "@/components/SiteLayout";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Link } from "wouter";
import { Home, GraduationCap, Users, Compass, ArrowRight, HandHeart } from "lucide-react";

const headingFont = { fontFamily: "'Playfair Display', serif" } as const;

const approach = [
  {
    icon: Home,
    title: "Housing Stability",
    description:
      "Safe, stable transitional housing so participants have a dignified place to live while they rebuild.",
    href: "/transitional-housing",
  },
  {
    icon: GraduationCap,
    title: "AI Workforce Training",
    description:
      "Hands-on, applied training that builds career-ready skills for in-demand, AI-enabled roles.",
    href: "/ai-workforce-training",
  },
  {
    icon: Users,
    title: "Mentorship",
    description:
      "Caring mentors who offer guidance, encouragement, and connection throughout the journey.",
    href: "/volunteer",
  },
  {
    icon: Compass,
    title: "Independent Living",
    description:
      "Life-skills coaching and planning that prepare participants for stable, independent living.",
    href: "/programs",
  },
];

export default function WhoWeServePage() {
  return (
    <SiteLayout
      title="Who We Serve — Queen Ventures"
      description="Queen Ventures serves aging-out foster youth and transitioning veterans with housing, AI workforce training, and mentorship."
    >
      <PageHero
        eyebrow="Who We Serve"
        title="The People at the Heart of Our Mission"
        description="Queen Ventures focuses on two groups who too often face a sudden cliff of support — youth aging out of foster care and veterans transitioning to civilian life."
      />

      <section className="py-16 md:py-20 bg-background">
        <div className="container">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6" style={headingFont}>
              Aging-Out Foster Youth
            </h2>
            <div className="space-y-5 text-lg text-muted-foreground leading-relaxed">
              <p>
                Each year, thousands of young people "age out" of the foster care system —
                often around their 18th birthday — and lose the housing and support they
                depended on almost overnight. Without a safety net, many face an immediate
                risk of homelessness, unemployment, and isolation at the very moment they are
                expected to become fully independent.
              </p>
              <p>
                Queen Ventures helps bridge that gap with transitional housing, applied AI
                workforce training, mentorship, and independent-living preparation — giving
                young adults the stability and skills to build a future on their own terms.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6" style={headingFont}>
              Transitioning Veterans
            </h2>
            <div className="space-y-5 text-lg text-muted-foreground leading-relaxed">
              <p>
                Veterans returning to civilian life carry remarkable discipline and skill, yet
                the transition can be difficult. Many face challenges finding stable housing
                and employment, translating their service into a civilian career, and
                rebuilding community connection.
              </p>
              <p>
                We offer veterans the same wraparound support — housing stability, career-ready
                AI workforce training, and dedicated mentorship — to help them move confidently
                into their next chapter.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-background">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6" style={headingFont}>
            Our Wraparound Approach
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl mb-12">
            We combine four kinds of support into one connected pathway, because lasting change
            rarely comes from any single service alone.
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {approach.map((item) => {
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
                  <CardContent>
                    <Link
                      href={item.href}
                      className="text-sm font-semibold text-primary hover:underline"
                    >
                      Learn more
                    </Link>
                  </CardContent>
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
              Ready to Take the First Step?
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              If you are aging out of foster care or transitioning from military service, we
              would love to hear from you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild>
                <Link href="/apply">
                  Apply for Support
                  <ArrowRight className="h-4 w-4 ml-2" aria-hidden="true" />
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
