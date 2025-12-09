import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import { UseCasesPreview } from "@/components/home/UseCasesPreview";
import { StatsSection } from "@/components/home/StatsSection";
import { ComparisonSection } from "@/components/home/ComparisonSection";
import { CTASection } from "@/components/home/CTASection";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <StatsSection />
      <FeaturesSection />
      <UseCasesPreview />
      <ComparisonSection />
      <CTASection />
    </Layout>
  );
};

export default Index;
