import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ArrowRight,
  GraduationCap,
  HandHeart,
  Heart,
  Home as HomeIcon,
  Target,
  Users,
  Newspaper,
  Calendar,
  ShieldCheck,
} from "lucide-react";
import { NewsletterSignup } from "@/components/NewsletterSignup";
import { SiteLayout } from "@/components/SiteLayout";
import { ProgramDisclaimer } from "@/components/ProgramDisclaimer";
import { ORG } from "@/const";
import { Link } from "wouter";
import { trpc } from "@/lib/trpc";

export default function HomePage() {
  const { data: newsletters } = trpc.newsletterEdition.getPublished.useQuery();

  return (
    <SiteLayout>
      {/* Hero Section */}
      <section className="relative pt-20 pb-20 md:pt-28 md:pb-28 overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: "url(/images/hero-background.png)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          aria-hidden="true"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/85 to-primary/70"></div>
        </div>

        <div className="container relative z-10">
          <div className="max-w-3xl">
            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Building Foundations. <span className="text-secondary">Rebuilding</span> Futures.
            </h1>
            <p className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 text-white font-semibold mb-6">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              A 501(c)(3) Nonprofit Organization
            </p>
            <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
              Queen Ventures helps aging-out foster youth and transitioning veterans access
              housing stability, applied AI workforce training, mentorship, and career
              pathways through a 180-day transitional support program.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-4">
              <Link href="/apply">
                <Button
                  size="lg"
                  className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-lg px-8 w-full sm:w-auto font-semibold"
                >
                  Apply for Support
                  <ArrowRight className="h-5 w-5 ml-2" aria-hidden="true" />
                </Button>
              </Link>
              <Link href="/volunteer">
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-white/10 text-white border-white/40 hover:bg-white/20 text-lg px-8 w-full sm:w-auto"
                >
                  <HandHeart className="h-5 w-5 mr-2" aria-hidden="true" />
                  Volunteer
                </Button>
              </Link>
              <Link href="/donate">
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-white/10 text-white border-white/40 hover:bg-white/20 text-lg px-8 w-full sm:w-auto"
                >
                  <Heart className="h-5 w-5 mr-2" aria-hidden="true" />
                  Donate
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Mission / What We Do */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-4">
              <Heart className="h-4 w-4" aria-hidden="true" />
              <span className="text-sm font-semibold">Our Mission</span>
            </div>
            <h2
              className="text-3xl md:text-4xl font-bold text-foreground mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Stability First, Skills for the Future
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              We believe lasting economic mobility starts with a safe place to live and the
              skills to build a career. Queen Ventures provides aging-out foster youth and
              transitioning veterans with wraparound support — combining transitional housing,
              applied AI workforce training, and mentorship — all at no cost to participants.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-2 hover:border-primary transition-colors">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <HomeIcon className="h-6 w-6 text-primary" aria-hidden="true" />
                </div>
                <CardTitle className="text-2xl">Transitional Housing</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Safe, stable, supportive housing during the 180-day program, giving
                  participants the foundation and dignity they need to focus on their goals.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-colors">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-secondary/20 flex items-center justify-center mb-4">
                  <GraduationCap className="h-6 w-6 text-secondary-foreground" aria-hidden="true" />
                </div>
                <CardTitle className="text-2xl">AI Workforce Training</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Hands-on, applied training in AI tools, workflow automation, and cloud
                  fundamentals — building real career readiness for in-demand roles.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-colors">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-primary" aria-hidden="true" />
                </div>
                <CardTitle className="text-2xl">Mentorship & Mobility</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  One-on-one mentorship, life-skills coaching, and job-placement support to
                  help participants prepare for independent living and long-term economic
                  mobility.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Mission Forward 180-Day Program overview */}
      <section className="py-20 md:py-28 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-4">
              <Target className="h-4 w-4" aria-hidden="true" />
              <span className="text-sm font-semibold">Our Flagship Program</span>
            </div>
            <h2
              className="text-3xl md:text-4xl font-bold text-foreground mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Mission Forward: A 180-Day Transitional Support Program
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Mission Forward pairs stable transitional housing with applied AI workforce
              training and mentorship, helping participants move toward career readiness and
              independent living over two structured phases.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-10">
            <Card className="border-2">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold">
                    1
                  </div>
                  Phase 1: Foundation (Days 1–90)
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  "Move-in to safe, stable transitional housing",
                  "Cloud computing fundamentals (AWS, Azure, Google Cloud)",
                  "Applied AI tools and workflow automation training",
                  "Financial literacy and personal credit education",
                  "Life skills and professional development",
                  "Mentorship and one-on-one coaching",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2">
                    <span className="text-primary mt-1" aria-hidden="true">▸</span>
                    <span className="text-sm">{item}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center text-sm font-bold">
                    2
                  </div>
                  Phase 2: Launch (Days 91–180)
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  "Advanced technical skills and specialization",
                  "Entrepreneurial training and career planning",
                  "Job-placement support with partner employers",
                  "Paid apprenticeships, when available",
                  "Micro-grants for eligible program graduates",
                  "Independent living preparation",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2">
                    <span className="text-secondary-foreground mt-1" aria-hidden="true">▸</span>
                    <span className="text-sm">{item}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <ProgramDisclaimer className="max-w-3xl mx-auto mb-10" />

          <div className="text-center">
            <Link href="/programs">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                Explore the Program
                <ArrowRight className="h-5 w-5 ml-2" aria-hidden="true" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Transitional Housing Facilities */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-4">
              <HomeIcon className="h-4 w-4" aria-hidden="true" />
              <span className="text-sm font-semibold">A Safe Place to Start</span>
            </div>
            <h2
              className="text-3xl md:text-4xl font-bold text-foreground mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Transitional Housing Facilities
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Queen Ventures provides safe, stable transitional housing for foster youth and
              veterans throughout their 180-day program — supportive environments that protect
              participant dignity while they build workforce readiness and prepare for
              independent living.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Supportive Shared Housing",
                body: "Stable, furnished homes where participants live in a supportive community while they train and plan their next steps.",
              },
              {
                title: "Multi-Unit Residences",
                body: "Transitional units that give each participant a safe, dignified place to live during the program.",
              },
              {
                title: "Independent Living Prep",
                body: "Housing paired with life-skills coaching to help participants prepare for stable, independent living after the program.",
              },
            ].map((card) => (
              <Card key={card.title} className="border-2">
                <CardHeader>
                  <CardTitle className="text-xl">{card.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{card.body}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/transitional-housing">
              <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                Learn About Our Housing
                <ArrowRight className="h-5 w-5 ml-2" aria-hidden="true" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 md:py-28 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-4">
              <Newspaper className="h-4 w-4" aria-hidden="true" />
              <span className="text-sm font-semibold">Latest Updates</span>
            </div>
            <h2
              className="text-3xl md:text-4xl font-bold text-foreground mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              From Our Newsletter
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Stories from our programs, updates on AI workforce training, and ways to support
              foster youth and veterans in our community.
            </p>
          </div>

          {newsletters && newsletters.length > 0 && (
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {newsletters.slice(0, 3).map((newsletter) => (
                <Link key={newsletter.id} href={`/newsletter/${newsletter.id}`}>
                  <Card className="h-full hover:border-primary transition-all hover:shadow-lg cursor-pointer group">
                    <CardHeader>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                        <Calendar className="h-4 w-4" aria-hidden="true" />
                        {new Date(newsletter.sentAt || newsletter.createdAt).toLocaleDateString(
                          "en-US",
                          { year: "numeric", month: "long", day: "numeric" },
                        )}
                      </div>
                      <CardTitle className="text-xl group-hover:text-primary transition-colors line-clamp-2">
                        {newsletter.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="line-clamp-3">
                        {newsletter.content.substring(0, 200).replace(/[#*]/g, "")}...
                      </CardDescription>
                      <div className="mt-4 text-primary font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                        Read More
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}

          <div className="text-center mb-12">
            <Link href="/newsletter">
              <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                View All Newsletters
                <ArrowRight className="h-5 w-5 ml-2" aria-hidden="true" />
              </Button>
            </Link>
          </div>

          <div className="max-w-2xl mx-auto">
            <NewsletterSignup />
          </div>
        </div>
      </section>

      {/* Get Involved / Partnership */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary/80">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto">
            <h2
              className="text-3xl md:text-4xl font-bold text-white mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Build the Future With Us
            </h2>
            <p className="text-lg text-white/90 mb-8 leading-relaxed">
              Queen Ventures welcomes volunteers, mentors, employers, and community partners who
              want to help foster youth and veterans achieve housing stability and economic
              mobility. Your support — through mentorship, hiring graduates, or donations —
              helps make this work possible.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/volunteer">
                <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-lg px-8 font-semibold">
                  <HandHeart className="h-5 w-5 mr-2" aria-hidden="true" />
                  Volunteer With Us
                </Button>
              </Link>
              <Link href="/donate">
                <Button size="lg" variant="outline" className="bg-white/10 text-white border-white/40 hover:bg-white/20 text-lg px-8">
                  <Heart className="h-5 w-5 mr-2" aria-hidden="true" />
                  Donate
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
