import { Check, X, Minus } from "lucide-react";

const competitors = [
  { name: "Go-X", highlight: true },
  { name: "Zoom AI" },
  { name: "Copilot" },
  { name: "HireVue" },
  { name: "Gong" },
  { name: "Fireflies" },
];

type FeatureValue = boolean | "partial";

const features: { name: string; goX: FeatureValue; zoom: FeatureValue; copilot: FeatureValue; hireVue: FeatureValue; gong: FeatureValue; fireflies: FeatureValue }[] = [
  { name: "Real-time Transcription", goX: true, zoom: true, copilot: true, hireVue: true, gong: true, fireflies: true },
  { name: "Sentiment Analysis", goX: true, zoom: "partial", copilot: true, hireVue: true, gong: true, fireflies: "partial" },
  { name: "Physiological Signals", goX: true, zoom: false, copilot: false, hireVue: false, gong: false, fireflies: false },
  { name: "Biometric Analytics", goX: true, zoom: false, copilot: false, hireVue: "partial", gong: false, fireflies: false },
  { name: "HR-Grade Scoring", goX: true, zoom: false, copilot: false, hireVue: true, gong: false, fireflies: false },
  { name: "Bias Detection", goX: true, zoom: false, copilot: false, hireVue: "partial", gong: false, fireflies: false },
  { name: "Cross-Platform", goX: true, zoom: false, copilot: "partial", hireVue: false, gong: true, fireflies: true },
  { name: "Real-time Coaching", goX: true, zoom: false, copilot: false, hireVue: false, gong: true, fireflies: false },
];

function FeatureStatus({ status }: { status: boolean | "partial" }) {
  if (status === true) {
    return (
      <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center">
        <Check className="w-4 h-4 text-emerald-500" />
      </div>
    );
  }
  if (status === "partial") {
    return (
      <div className="w-6 h-6 rounded-full bg-amber-500/20 flex items-center justify-center">
        <Minus className="w-4 h-4 text-amber-500" />
      </div>
    );
  }
  return (
    <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center">
      <X className="w-4 h-4 text-muted-foreground" />
    </div>
  );
}

export function ComparisonSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-20" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Replace 5 Tools with{" "}
            <span className="text-gradient">One Intelligence Layer</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Go-X is the only platform combining multimodal AI, physiological signals, and HR-grade analytics.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="glass rounded-2xl overflow-hidden max-w-5xl mx-auto">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-4 font-display font-semibold text-foreground">Feature</th>
                  {competitors.map((comp) => (
                    <th
                      key={comp.name}
                      className={`p-4 text-center ${
                        comp.highlight
                          ? "bg-primary/10 text-primary font-bold"
                          : "text-muted-foreground font-medium"
                      }`}
                    >
                      <span className="text-sm">{comp.name}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {features.map((feature, index) => (
                  <tr
                    key={feature.name}
                    className={`border-b border-border/50 ${
                      index % 2 === 0 ? "bg-card/30" : ""
                    }`}
                  >
                    <td className="p-4 text-sm text-foreground">{feature.name}</td>
                    <td className="p-4 bg-primary/5">
                      <div className="flex justify-center">
                        <FeatureStatus status={feature.goX} />
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex justify-center">
                        <FeatureStatus status={feature.zoom} />
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex justify-center">
                        <FeatureStatus status={feature.copilot} />
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex justify-center">
                        <FeatureStatus status={feature.hireVue} />
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex justify-center">
                        <FeatureStatus status={feature.gong} />
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex justify-center">
                        <FeatureStatus status={feature.fireflies} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
