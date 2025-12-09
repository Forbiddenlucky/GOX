import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Briefcase,
  Check,
  GraduationCap,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";

const useCases = [
  {
    id: "recruitment",
    icon: Briefcase,
    title: "Recruitment & HR",
    tagline: "Hire smarter, faster, fairer",
    description:
      "Transform your hiring process with objective candidate scoring, interviewer bias detection, and comprehensive behavioral analytics that help you make better hiring decisions.",
    gradient: "from-primary to-blue-500",
    stats: [
      { value: "87%", label: "Faster Hiring" },
      { value: "40%", label: "Less Bias" },
      { value: "3.2x", label: "Better Retention" },
    ],
    features: [
      {
        title: "Zai Candidate Scoring",
        description:
          "AI-powered scoring that evaluates candidates across communication, engagement, stress response, and cultural fit indicators.",
      },
      {
        title: "Interviewer Bias Detection",
        description:
          "Real-time alerts when interviewers show patterns of unconscious bias, with coaching recommendations for improvement.",
      },
      {
        title: "Candidate Report Cards",
        description:
          "Comprehensive post-interview reports with behavioral analysis, comparison to role benchmarks, and hiring recommendations.",
      },
      {
        title: "ATS Integration",
        description:
          "Seamlessly push candidate insights to your existing Applicant Tracking System with automatic score synchronization.",
      },
    ],
  },
  {
    id: "sales",
    icon: TrendingUp,
    title: "Sales & Revenue Teams",
    tagline: "Close more deals with deeper insights",
    description:
      "Understand buyer engagement in real-time, detect objection sentiment, identify buying signals, and coach your reps to peak performance with data-driven feedback.",
    gradient: "from-emerald-400 to-primary",
    stats: [
      { value: "34%", label: "Higher Close Rate" },
      { value: "28%", label: "Shorter Sales Cycle" },
      { value: "2.1x", label: "Rep Performance" },
    ],
    features: [
      {
        title: "Engagement Heatmaps",
        description:
          "Visual timeline of prospect engagement throughout the call, highlighting moments of peak interest and disengagement.",
      },
      {
        title: "Objection Sentiment Analysis",
        description:
          "Detect the emotional weight behind objections to understand which concerns are deal-breakers vs. negotiation tactics.",
      },
      {
        title: "Rep Performance Coaching",
        description:
          "Personalized coaching recommendations based on call analysis, with specific areas for improvement and success patterns.",
      },
      {
        title: "Deal Intelligence",
        description:
          "Predict deal outcomes based on behavioral signals and conversation patterns across your pipeline.",
      },
    ],
  },
  {
    id: "leadership",
    icon: Users,
    title: "Remote Teams & Leadership",
    tagline: "Lead with empathy and data",
    description:
      "Monitor team wellbeing, optimize meeting culture, ensure equitable participation, and identify burnout signals before they become problems.",
    gradient: "from-violet-500 to-primary",
    stats: [
      { value: "45%", label: "Reduced Burnout" },
      { value: "60%", label: "Better Participation" },
      { value: "38%", label: "Fewer Meetings" },
    ],
    features: [
      {
        title: "Team Stress Trends",
        description:
          "Aggregate stress and fatigue indicators across your team with early warning alerts for potential burnout.",
      },
      {
        title: "Participation Equality",
        description:
          "Ensure all voices are heard with speaking time distribution, interruption analysis, and inclusion metrics.",
      },
      {
        title: "Meeting Load Optimization",
        description:
          "Identify meeting overload patterns and get recommendations for consolidation and elimination.",
      },
      {
        title: "Culture Analytics",
        description:
          "Track team dynamics, collaboration patterns, and cultural health indicators over time.",
      },
    ],
  },
  {
    id: "learning",
    icon: GraduationCap,
    title: "Learning & Coaching",
    tagline: "Accelerate skill development",
    description:
      "Analyze presenter performance, track behavioral improvements over time, and optimize training programs with objective metrics and personalized feedback.",
    gradient: "from-amber-400 to-accent",
    stats: [
      { value: "2.3x", label: "Skill Improvement" },
      { value: "50%", label: "Training Time Saved" },
      { value: "4.8★", label: "Trainer Rating" },
    ],
    features: [
      {
        title: "Presenter Analytics",
        description:
          "Comprehensive analysis of presentation skills including pacing, engagement, confidence, and audience response.",
      },
      {
        title: "Behavioral Timeline",
        description:
          "Detailed breakdown of behavioral patterns throughout sessions with specific improvement recommendations.",
      },
      {
        title: "Progress Tracking",
        description:
          "Track skill development over time with objective metrics and visual progress reports.",
      },
      {
        title: "Personalized Coaching",
        description:
          "AI-generated coaching plans tailored to individual learning styles and improvement areas.",
      },
    ],
  },
];

export default function UseCases() {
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
                Use Cases
              </span>
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Intelligence for{" "}
              <span className="text-gradient">Every Team</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              From hiring the best talent to closing more deals, Go-X transforms
              how teams understand and leverage human dynamics in virtual
              meetings.
            </p>
          </div>
        </div>
      </section>

      {/* Use Case Sections */}
      {useCases.map((useCase, index) => (
        <section
          key={useCase.id}
          id={useCase.id}
          className={`py-24 relative overflow-hidden ${
            index % 2 === 1 ? "bg-card/30" : ""
          }`}
        >
          <div className="container mx-auto px-4">
            {/* Header */}
            <div className="max-w-3xl mx-auto text-center mb-16">
              <div
                className={`inline-flex w-16 h-16 rounded-2xl bg-gradient-to-br ${useCase.gradient} items-center justify-center mb-6`}
              >
                <useCase.icon className="w-8 h-8 text-primary-foreground" />
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                {useCase.title}
              </h2>
              <p className="text-lg text-primary font-medium mb-4">
                {useCase.tagline}
              </p>
              <p className="text-muted-foreground">{useCase.description}</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto mb-16">
              {useCase.stats.map((stat) => (
                <div key={stat.label} className="glass rounded-xl p-6 text-center">
                  <div className="font-display text-3xl md:text-4xl font-bold text-gradient mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
              {useCase.features.map((feature) => (
                <div
                  key={feature.title}
                  className="glass rounded-xl p-6 hover:border-primary/30 transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <Check className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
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
              Find Your Use Case
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Not sure which solution is right for you? Talk to our team for a
              personalized demo.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="xl">
                Start Free Trial
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button variant="heroSecondary" size="xl">
                Schedule Demo
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
