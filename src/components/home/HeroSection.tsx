import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Sparkles } from "lucide-react";
import { DashboardPreview } from "./DashboardPreview";

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-radial-primary opacity-50" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[400px] bg-radial-accent opacity-30" />
      
      {/* Floating orbs */}
      <div className="absolute top-20 left-20 w-64 h-64 rounded-full bg-primary/10 blur-3xl float" />
      <div className="absolute bottom-20 right-20 w-48 h-48 rounded-full bg-accent/10 blur-3xl float" style={{ animationDelay: "-3s" }} />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left: Content */}
            <div className="text-center lg:text-left stagger-children">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-primary/30 mb-6">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-foreground">
                  Powered by TensorGo AI
                </span>
              </div>

              {/* Headline */}
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Your Meeting's{" "}
                <span className="text-gradient">MRI Scanner</span>
                <br />
                <span className="text-muted-foreground">for Hidden Signals</span>
              </h1>

              {/* Subheadline */}
              <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0">
                Go-X reveals what words can't show — stress patterns, engagement
                levels, bias signals, and physiological cues that transform
                every meeting into actionable intelligence.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button variant="hero" size="xl">
                  Start Free Trial
                  <ArrowRight className="w-5 h-5" />
                </Button>
                <Button variant="heroSecondary" size="xl">
                  <Play className="w-5 h-5" />
                  Watch Demo
                </Button>
              </div>

              {/* Social Proof */}
              <div className="mt-10 pt-8 border-t border-border/50">
                <p className="text-sm text-muted-foreground mb-4">
                  Trusted by forward-thinking teams at
                </p>
                <div className="flex flex-wrap items-center gap-8 justify-center lg:justify-start opacity-60">
                  {["Microsoft", "Google", "Salesforce", "HubSpot", "Zoom"].map(
                    (company) => (
                      <span
                        key={company}
                        className="font-display font-semibold text-lg text-muted-foreground"
                      >
                        {company}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>

            {/* Right: Dashboard Preview */}
            <div className="relative lg:pl-8">
              <DashboardPreview />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
