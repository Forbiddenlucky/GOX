import { Button } from "@/components/ui/button";
import { ArrowRight, Briefcase, GraduationCap, TrendingUp, Users } from "lucide-react";
import { Link } from "react-router-dom";

const useCases = [
  {
    icon: Briefcase,
    title: "Recruitment & HR",
    description: "Score candidates objectively, detect interviewer bias, and make data-driven hiring decisions.",
    stats: "87% faster hiring decisions",
    color: "from-primary to-blue-500",
  },
  {
    icon: TrendingUp,
    title: "Sales & Revenue",
    description: "Understand buyer engagement, detect objection sentiment, and coach reps with real data.",
    stats: "34% higher close rates",
    color: "from-emerald-400 to-primary",
  },
  {
    icon: Users,
    title: "Remote Leadership",
    description: "Monitor team stress, optimize meeting loads, and ensure participation equality.",
    stats: "45% reduced burnout",
    color: "from-violet-500 to-primary",
  },
  {
    icon: GraduationCap,
    title: "Learning & Coaching",
    description: "Analyze presenter performance, track behavioral improvements, and optimize training.",
    stats: "2.3x skill improvement",
    color: "from-amber-400 to-accent",
  },
];

export function UseCasesPreview() {
  return (
    <section className="py-24 relative overflow-hidden bg-card/30">
      {/* Background */}
      <div className="absolute inset-0 bg-grid opacity-20" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Intelligence for{" "}
            <span className="text-gradient">Every Team</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            From hiring to closing deals, Go-X transforms how teams understand
            human dynamics in virtual meetings.
          </p>
        </div>

        {/* Use Cases Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {useCases.map((useCase, index) => (
            <div
              key={useCase.title}
              className="group relative glass rounded-2xl p-8 overflow-hidden hover:border-primary/30 transition-all duration-300"
            >
              {/* Gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${useCase.color} opacity-5 group-hover:opacity-10 transition-opacity`} />
              
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-6">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${useCase.color} flex items-center justify-center shadow-lg`}>
                    <useCase.icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                    {useCase.stats}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-foreground mb-3">
                  {useCase.title}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {useCase.description}
                </p>
                <Link
                  to="/use-cases"
                  className="inline-flex items-center gap-2 text-primary font-medium group-hover:gap-3 transition-all"
                >
                  Learn more
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button variant="heroSecondary" size="lg" asChild>
            <Link to="/use-cases">
              Explore All Use Cases
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
