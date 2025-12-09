import { 
  Activity, 
  Brain, 
  Eye, 
  Heart, 
  Mic, 
  Shield, 
  Sparkles, 
  Users,
  BarChart3,
  Lock
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "Multimodal Intelligence",
    description: "Analyze audio, video, and physiological signals simultaneously for complete meeting understanding.",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Heart,
    title: "Physiological Analytics",
    description: "Track heart rate, respiration, stress levels, and SPO2 in real-time without wearables.",
    color: "text-rose-400",
    bgColor: "bg-rose-500/10",
  },
  {
    icon: Eye,
    title: "Behavioral Cues",
    description: "Detect micro-expressions, eye-gaze patterns, and non-verbal signals that reveal true engagement.",
    color: "text-amber-400",
    bgColor: "bg-amber-500/10",
  },
  {
    icon: Mic,
    title: "Voice Biometrics",
    description: "Analyze speech patterns, sentiment, and vocal biomarkers for identity verification and mood detection.",
    color: "text-emerald-400",
    bgColor: "bg-emerald-500/10",
  },
  {
    icon: BarChart3,
    title: "HR-Grade Scoring",
    description: "Get recruitment-ready candidate scores and coaching recommendations backed by science.",
    color: "text-violet-400",
    bgColor: "bg-violet-500/10",
  },
  {
    icon: Shield,
    title: "Bias Detection",
    description: "Identify and eliminate unconscious bias in interviews and meetings with AI-powered insights.",
    color: "text-blue-400",
    bgColor: "bg-blue-500/10",
  },
];

export function FeaturesSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-radial-primary opacity-30" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-primary/30 mb-6">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-foreground">Core Capabilities</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Deeper Signals,{" "}
            <span className="text-gradient">Better Decisions</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Go-X combines cutting-edge AI with physiological intelligence to reveal
            what traditional meeting tools can't see.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group glass rounded-2xl p-6 hover:border-primary/30 transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`w-12 h-12 rounded-xl ${feature.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <feature.icon className={`w-6 h-6 ${feature.color}`} />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Integration Bar */}
        <div className="mt-16 glass rounded-2xl p-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                Seamless Integration
              </h3>
              <p className="text-muted-foreground">
                Works with your existing workflow via Chrome extension
              </p>
            </div>
            <div className="flex items-center gap-6">
              {["Zoom", "Google Meet", "Teams"].map((platform) => (
                <div
                  key={platform}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-muted"
                >
                  <Lock className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium text-foreground">{platform}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
