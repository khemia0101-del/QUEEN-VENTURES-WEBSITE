import { SiteLayout } from "@/components/SiteLayout";
import { PageHero } from "@/components/PageHero";
import { ORG } from "@/const";

const headingFont = { fontFamily: "'Playfair Display', serif" } as const;

const sections = [
  {
    heading: "Information We Collect",
    body: "We collect information you choose to provide — such as your name, email address, and any details you include — when you contact us, apply for our programs, sign up for our newsletter, volunteer, or make a donation. We also collect limited, standard technical information (such as your browser type and pages visited) to help us understand how our website is used.",
  },
  {
    heading: "How We Use Information",
    body: "We use the information you provide to respond to your inquiries, evaluate program applications, send updates you have requested, process donations, and improve our programs and website. We do not sell your personal information.",
  },
  {
    heading: "Donations",
    body: "Donations are processed by trusted third-party payment providers. Payment card details are handled directly by those providers and are not stored on our servers. We retain records of donations as required for nonprofit accounting and tax purposes.",
  },
  {
    heading: "How We Share Information",
    body: "We share information only with service providers who help us operate our programs and website (for example, payment processors and email tools), when required by law, or with your consent. These providers are permitted to use the information only to perform services for us.",
  },
  {
    heading: "Data Security & Retention",
    body: "We take reasonable measures to protect the information we hold and retain it only as long as needed for the purposes described in this policy or as required by law.",
  },
  {
    heading: "Your Choices",
    body: "You may unsubscribe from our newsletter at any time using the link in our emails. To request access to, correction of, or deletion of information we hold about you, please contact us using the details below.",
  },
  {
    heading: "Children's Privacy",
    body: "Our website is intended for adults. We do not knowingly collect personal information from children under 13.",
  },
  {
    heading: "Changes to This Policy",
    body: "We may update this Privacy Policy from time to time. Material changes will be reflected by updating the date below.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <SiteLayout
      title="Privacy Policy — Queen Ventures"
      description="How Queen Ventures collects, uses, and protects personal information."
    >
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="Your privacy matters to us. This policy explains what information we collect and how we use and protect it."
      />

      <section className="py-16 md:py-20 bg-background">
        <div className="container">
          <div className="max-w-3xl space-y-10">
            {sections.map((section) => (
              <div key={section.heading}>
                <h2
                  className="text-2xl md:text-3xl font-bold text-foreground mb-3"
                  style={headingFont}
                >
                  {section.heading}
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">{section.body}</p>
              </div>
            ))}

            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3" style={headingFont}>
                Contact Us
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                If you have questions about this Privacy Policy or your information, contact{" "}
                {ORG.name} at{" "}
                <a href={`mailto:${ORG.email}`} className="font-semibold text-primary hover:underline">
                  {ORG.email}
                </a>{" "}
                or by mail at {ORG.addressLines.join(", ")}.
              </p>
            </div>

            <p className="text-sm text-muted-foreground">Last updated: 2026.</p>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
