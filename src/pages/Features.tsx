import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import {
  Activity,
  ArrowRight,
  BarChart3,
  Brain,
  Eye,
  Heart,
  Lock,
  Mic,
  Shield,
  Sparkles,
  Video,
  Zap,
} from "lucide-react";

const featureSections = [
  {
    id: "multimodal",
    badge: "Core Technology",
    title: "Multimodal Meeting Intelligence",
    tagline: "See the complete picture, not just words",
    description:
      "Go-X processes audio, video, and physiological signals simultaneously to deliver insights that single-modal tools simply cannot provide.",
    features: [
      "Real-time audio transcription with speaker identification",
      "Video analysis for facial expressions and body language",
      "Synchronized physiological signal processing",
      "Cross-modal correlation for deeper insights",
    ],
    icon: Brain,
    gradient: "from-primary to-blue-500",
  },
  {
    id: "physiological",
    badge: "Unique Capability",
    title: "Physiological & Non-Verbal Analytics",
    tagline: "The signals that words can't hide",
    description:
      "Our proprietary algorithms extract heart rate, respiration patterns, stress indicators, and SPO2 levels directly from video—no wearables needed.",
    features: [
      "Heart rate variability (HRV) monitoring",
      "Respiration rate tracking",
      "Stress level inference",
      "Micro-expression detection",
      "Eye-gaze pattern analysis",
    ],
    icon: Heart,
    gradient: "from-rose-400 to-primary",
  },
  {
    id: "realtime",
    badge: "Real-Time",
    title: "Live Summaries & Smart Clips",
    tagline: "Never miss a key moment",
    description:
      "Get instant summaries, automatic highlight clips, and real-time coaching suggestions while your meeting is still in progress.",
    features: [
      "AI-generated meeting summaries",
      "Automatic key moment detection",
      "Smart clip extraction",
      "Action item identification",
      "Follow-up recommendations",
    ],
    icon: Zap,
    gradient: "from-amber-400 to-accent",
  },
  {
    id: "bias",
    badge: "HR-Grade",
    title: "Bias & Engagement Diagnostics",
    tagline: "Fair, objective, science-backed",
    description:
      "Identify unconscious bias patterns, measure true engagement levels, and ensure equitable participation across all meeting participants.",
    features: [
      "Interviewer bias detection and scoring",
      "Participation equality metrics",
      "Engagement heatmaps",
      "Speaking time distribution",
      "Interruption pattern analysis",
    ],
    icon: BarChart3,
    gradient: "from-violet-500 to-primary",
  },
  {
    id: "integrations",
    badge: "Seamless",
    title: "Universal Platform Integration",
    tagline: "Works where you already meet",
    description:
      "Deploy Go-X across Zoom, Google Meet, and Microsoft Teams with a simple Chrome extension. No IT setup required.",
    features: [
      "One-click Chrome extension install",
      "Zoom, Meet, and Teams support",
      "SSO and enterprise authentication",
      "API access for custom integrations",
      "Webhook notifications",
    ],
    icon: Video,
    gradient: "from-emerald-400 to-primary",
  },
  {
    id: "security",
    badge: "Enterprise-Ready",
    title: "Security, Privacy & Compliance",
    tagline: "Your data, protected",
    description:
      "Built with security-first architecture, Go-X meets the strictest enterprise requirements including SOC 2, GDPR, and HIPAA compliance.",
    features: [
      "SOC 2 Type II certified",
      "GDPR and CCPA compliant",
      "HIPAA-ready infrastructure",
      "End-to-end encryption",
      "Data residency options",
    ],
    icon: Shield,
    gradient: "from-blue-400 to-primary",
  },
];

export default function Features() {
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
                Platform Capabilities
              </span>
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              The Complete{" "}
              <span className="text-gradient">Meeting Intelligence</span> Stack
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              From physiological signals to HR-grade scoring, Go-X provides the
              deepest level of meeting analytics available today.
            </p>
          </div>
        </div>
      </section>

      {/* Feature Sections */}
      {featureSections.map((section, index) => (
        <section
          key={section.id}
          id={section.id}
          className={`py-24 relative overflow-hidden ${
            index % 2 === 1 ? "bg-card/30" : ""
          }`}
        >
          <div className="container mx-auto px-4">
            <div
              className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Content */}
              <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 mb-4">
                  <span className="text-xs font-semibold text-primary">
                    {section.badge}
                  </span>
                </div>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                  {section.title}
                </h2>
                <p className="text-lg text-primary font-medium mb-4">
                  {section.tagline}
                </p>
                <p className="text-muted-foreground mb-8">
                  {section.description}
                </p>
                <ul className="space-y-3 mb-8">
                  {section.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center mt-0.5">
                        <Activity className="w-3 h-3 text-primary" />
                      </div>
                      <span className="text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button variant="heroSecondary">
                  Learn More
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>

              {/* Visual */}
              <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                <div className="relative">
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${section.gradient} opacity-20 blur-3xl rounded-3xl`}
                  />
                  <div className="relative glass-strong rounded-2xl p-8 glow-subtle">
                    <div
                      className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${section.gradient} flex items-center justify-center mb-6 mx-auto`}
                    >
                      <section.icon className="w-10 h-10 text-primary-foreground" />
                    </div>
                    <div className="space-y-4">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="glass rounded-lg p-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-muted animate-pulse" />
                            <div className="flex-1 space-y-2">
                              <div className="h-3 bg-muted rounded w-3/4 animate-pulse" />
                              <div className="h-2 bg-muted/50 rounded w-1/2 animate-pulse" />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
              Ready to Transform Your Meetings?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Start your free trial and experience the power of deep meeting
              intelligence.
            </p>
            <Button variant="hero" size="xl">
              Start Free Trial
              <ArrowRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
