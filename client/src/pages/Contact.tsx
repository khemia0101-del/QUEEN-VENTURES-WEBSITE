import { useState } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, MapPin, Clock } from "lucide-react";
import { ORG } from "@/const";

const headingFont = { fontFamily: "'Playfair Display', serif" } as const;

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    const href = `mailto:${ORG.email}?subject=${encodeURIComponent(
      subject || "Website Inquiry",
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
  };

  return (
    <SiteLayout
      title="Contact — Queen Ventures"
      description="Get in touch with Queen Ventures, a 501(c)(3) nonprofit serving aging-out foster youth and transitioning veterans."
    >
      <PageHero
        eyebrow="Contact"
        title="Get in Touch"
        description="Whether you want to apply, volunteer, partner, or simply learn more, we'd love to hear from you."
      />

      <section className="py-16 md:py-20 bg-background">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Contact details */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6" style={headingFont}>
                {ORG.name}
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                {ORG.tagline} &middot; EIN: {ORG.ein}
              </p>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <span
                    className="inline-flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10"
                    aria-hidden="true"
                  >
                    <Mail className="h-5 w-5 text-primary" />
                  </span>
                  <div>
                    <div className="font-semibold text-foreground">Email</div>
                    <a
                      href={`mailto:${ORG.email}`}
                      className="text-primary hover:underline"
                    >
                      {ORG.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span
                    className="inline-flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10"
                    aria-hidden="true"
                  >
                    <MapPin className="h-5 w-5 text-primary" />
                  </span>
                  <div>
                    <div className="font-semibold text-foreground">Mailing Address</div>
                    <address className="not-italic text-muted-foreground">
                      {ORG.addressLines.map((line) => (
                        <div key={line}>{line}</div>
                      ))}
                    </address>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span
                    className="inline-flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10"
                    aria-hidden="true"
                  >
                    <Clock className="h-5 w-5 text-primary" />
                  </span>
                  <div>
                    <div className="font-semibold text-foreground">Hours</div>
                    <div className="text-muted-foreground">Monday–Friday, 9:00 AM – 5:00 PM</div>
                  </div>
                </li>
              </ul>
            </div>

            {/* Contact form */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-6" style={headingFont}>
                Send Us a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    name="name"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input
                    id="subject"
                    name="subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>
                <Button type="submit" className="w-full sm:w-auto">
                  <Mail className="h-4 w-4 mr-2" aria-hidden="true" />
                  Send Message
                </Button>
                <p className="text-sm text-muted-foreground">
                  This form opens your email app pre-addressed to our team. You can also email us
                  directly at{" "}
                  <a href={`mailto:${ORG.email}`} className="font-semibold text-primary hover:underline">
                    {ORG.email}
                  </a>
                  .
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
