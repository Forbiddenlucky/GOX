import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check, Sparkles, Zap } from "lucide-react";

const plans = [
  {
    name: "Starter",
    description: "For small teams getting started with meeting intelligence",
    price: "$29",
    period: "per user/month",
    features: [
      "Up to 10 users",
      "50 meeting hours/month",
      "Real-time transcription",
      "Basic sentiment analysis",
      "Meeting summaries",
      "Zoom & Meet integration",
      "Email support",
    ],
    cta: "Start Free Trial",
    variant: "outline" as const,
    popular: false,
  },
  {
    name: "Professional",
    description: "For growing teams that need deeper insights",
    price: "$79",
    period: "per user/month",
    features: [
      "Up to 50 users",
      "Unlimited meeting hours",
      "Everything in Starter, plus:",
      "Physiological analytics",
      "Behavioral insights",
      "Zai candidate scoring",
      "Basic bias detection",
      "Teams integration",
      "Priority support",
      "API access",
    ],
    cta: "Start Free Trial",
    variant: "hero" as const,
    popular: true,
  },
  {
    name: "Enterprise",
    description: "For organizations requiring complete control",
    price: "Custom",
    period: "tailored pricing",
    features: [
      "Unlimited users",
      "Unlimited everything",
      "Everything in Professional, plus:",
      "Advanced bias detection",
      "Custom benchmarks",
      "SSO & SAML",
      "Data residency options",
      "Custom integrations",
      "Dedicated CSM",
      "SLA guarantee",
      "On-premise option",
    ],
    cta: "Contact Sales",
    variant: "heroSecondary" as const,
    popular: false,
  },
];

const faqs = [
  {
    question: "How does the free trial work?",
    answer:
      "Start with a 14-day free trial of any plan. No credit card required. You'll have full access to all features in your chosen tier.",
  },
  {
    question: "Can I change plans later?",
    answer:
      "Yes, you can upgrade or downgrade your plan at any time. Changes take effect at the start of your next billing cycle.",
  },
  {
    question: "What meeting platforms are supported?",
    answer:
      "Go-X works with Zoom, Google Meet, and Microsoft Teams via our Chrome extension. Native integrations coming soon.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Absolutely. We're SOC 2 Type II certified, GDPR compliant, and offer end-to-end encryption. Your data never trains our models.",
  },
  {
    question: "Do you offer discounts for nonprofits?",
    answer:
      "Yes! We offer 50% off for qualified nonprofit organizations. Contact our sales team to learn more.",
  },
];

export default function Pricing() {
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
                Simple, Transparent Pricing
              </span>
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Start Free,{" "}
              <span className="text-gradient">Scale with Confidence</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Choose the plan that fits your team. All plans include a 14-day
              free trial with no credit card required.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16 relative">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative glass rounded-2xl p-8 ${
                  plan.popular ? "border-primary glow-primary" : ""
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="px-4 py-1 rounded-full bg-primary text-primary-foreground text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center mb-8">
                  <h3 className="font-display text-2xl font-bold text-foreground mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {plan.description}
                  </p>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="font-display text-5xl font-bold text-gradient">
                      {plan.price}
                    </span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {plan.period}
                  </span>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center mt-0.5 flex-shrink-0">
                        <Check className="w-3 h-3 text-primary" />
                      </div>
                      <span className="text-sm text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button variant={plan.variant} className="w-full" size="lg">
                  {plan.cta}
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise Pitch */}
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="glass-strong rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 mb-4">
                  <Zap className="w-4 h-4 text-primary" />
                  <span className="text-xs font-semibold text-primary">
                    Enterprise
                  </span>
                </div>
                <h2 className="font-display text-3xl font-bold text-foreground mb-4">
                  Built for Scale, Designed for Security
                </h2>
                <p className="text-muted-foreground mb-6">
                  For organizations that need complete control, custom
                  integrations, and dedicated support. Our enterprise plan is
                  tailored to your specific requirements.
                </p>
                <ul className="space-y-2 mb-6">
                  {[
                    "Custom deployment options",
                    "Dedicated success manager",
                    "99.99% SLA guarantee",
                    "Custom training & onboarding",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm">
                      <Check className="w-4 h-4 text-primary" />
                      <span className="text-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
                <Button variant="hero" size="lg">
                  Talk to Sales
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-primary/10 blur-3xl rounded-3xl" />
                <div className="relative grid grid-cols-2 gap-4">
                  {[
                    { value: "Fortune 500", label: "Customers" },
                    { value: "99.99%", label: "Uptime SLA" },
                    { value: "24/7", label: "Support" },
                    { value: "SOC 2", label: "Certified" },
                  ].map((stat) => (
                    <div key={stat.label} className="glass rounded-xl p-4 text-center">
                      <div className="font-display text-xl font-bold text-gradient mb-1">
                        {stat.value}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 relative overflow-hidden bg-card/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground">
              Everything you need to know about Go-X pricing and plans.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq) => (
              <div key={faq.question} className="glass rounded-xl p-6">
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                  {faq.question}
                </h3>
                <p className="text-muted-foreground">{faq.answer}</p>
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
              Ready to Get Started?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Start your 14-day free trial today. No credit card required.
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
