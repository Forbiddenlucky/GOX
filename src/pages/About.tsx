import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Eye,
  Globe,
  Heart,
  Lock,
  Rocket,
  Shield,
  Sparkles,
  Target,
  Users,
  Zap,
} from "lucide-react";

const values = [
  {
    icon: Eye,
    title: "Transparency",
    description:
      "We believe in showing you exactly how our AI works. No black boxes, no hidden agendas.",
  },
  {
    icon: Heart,
    title: "Human-First",
    description:
      "Technology should enhance human connection, not replace it. We augment, not automate.",
  },
  {
    icon: Shield,
    title: "Trust & Privacy",
    description:
      "Your data belongs to you. We're committed to the highest standards of security and privacy.",
  },
  {
    icon: Target,
    title: "Science-Backed",
    description:
      "Every insight is grounded in peer-reviewed research and validated methodologies.",
  },
];

const milestones = [
  { year: "2020", title: "Founded", description: "Go-X founded by TensorGo team" },
  { year: "2021", title: "First Beta", description: "Launched beta with 50 companies" },
  { year: "2022", title: "Series A", description: "Raised $15M to scale the platform" },
  { year: "2023", title: "Zai Launch", description: "Introduced AI recruiting assistant" },
  { year: "2024", title: "Global Scale", description: "500K+ meetings analyzed monthly" },
];

export default function About() {
  return (
    <Layout>
      {/* Hero */}
      <section className="pt-24 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-radial-primary opacity-40" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-primary/30 mb-6">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-foreground">
                About Go-X
              </span>
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Making Meetings{" "}
              <span className="text-gradient">More Human</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We're on a mission to unlock the hidden intelligence in every
              meeting, helping teams make better decisions with deeper human
              understanding.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 relative overflow-hidden bg-card/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="glass rounded-2xl p-8">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-blue-500 flex items-center justify-center mb-6">
                <Rocket className="w-7 h-7 text-primary-foreground" />
              </div>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Our Mission
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                To transform virtual meetings from passive conversations into
                active intelligence platforms that reveal the complete human
                signal—enabling organizations to hire better, sell smarter, and
                lead with deeper empathy.
              </p>
            </div>
            <div className="glass rounded-2xl p-8">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent to-rose-400 flex items-center justify-center mb-6">
                <Globe className="w-7 h-7 text-accent-foreground" />
              </div>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Our Vision
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                A world where technology enhances human connection rather than
                diminishes it. Where every virtual interaction carries the
                richness and understanding of in-person communication. Where
                decisions are made with complete context.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Go-X Exists */}
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                Why Go-X Exists
              </h2>
            </div>
            <div className="glass rounded-2xl p-8 md:p-12">
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                When the world shifted to remote work, something was lost.
                Video calls captured our faces and voices, but missed the
                subtle cues that make human communication complete—the slight
                tension in a shoulder, the quickening of breath, the
                micro-expression that reveals true sentiment.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Traditional meeting tools treat video as a simple transmission
                medium. We saw an opportunity to make it an intelligence
                platform. By combining computer vision, audio analysis, and
                physiological signal processing, Go-X restores the human
                element to virtual communication.
              </p>
              <p className="text-lg text-foreground leading-relaxed font-medium">
                We believe that better understanding leads to better decisions.
                And better decisions lead to a better world.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 relative overflow-hidden bg-card/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Values
            </h2>
            <p className="text-muted-foreground">
              The principles that guide everything we build.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {values.map((value) => (
              <div
                key={value.title}
                className="glass rounded-xl p-6 text-center hover:border-primary/30 transition-all group"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <value.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Journey
            </h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-border" />

              {milestones.map((milestone, index) => (
                <div
                  key={milestone.year}
                  className={`relative flex items-center gap-8 mb-12 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Content */}
                  <div
                    className={`flex-1 ${
                      index % 2 === 0 ? "md:text-right md:pr-12" : "md:text-left md:pl-12"
                    } pl-20 md:pl-0`}
                  >
                    <div className="glass rounded-xl p-6 inline-block">
                      <span className="text-primary font-display font-bold text-xl">
                        {milestone.year}
                      </span>
                      <h3 className="font-display font-semibold text-foreground mt-1">
                        {milestone.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {milestone.description}
                      </p>
                    </div>
                  </div>

                  {/* Dot */}
                  <div className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full bg-primary -translate-x-1/2 glow-primary" />

                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block flex-1" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Compliance */}
      <section className="py-24 relative overflow-hidden bg-card/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Trust & Compliance
            </h2>
            <p className="text-muted-foreground">
              Enterprise-grade security and privacy you can count on.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { title: "SOC 2 Type II", description: "Certified compliant" },
              { title: "GDPR", description: "EU data protection ready" },
              { title: "HIPAA", description: "Healthcare compliant" },
              { title: "End-to-End Encryption", description: "256-bit AES" },
              { title: "Data Residency", description: "Choose your region" },
              { title: "Zero Data Training", description: "Your data stays yours" },
            ].map((item) => (
              <div key={item.title} className="glass rounded-xl p-6 text-center">
                <Lock className="w-8 h-8 text-primary mx-auto mb-3" />
                <h3 className="font-display font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
              Join the Future of Meeting Intelligence
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              We're always looking for talented people who share our vision.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="xl">
                View Careers
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button variant="heroSecondary" size="xl">
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
