import { Header } from "@/components/ui/header";
import { Hero } from "@/components/ui/hero";
import { ServicesSection } from "@/components/health/services-section";
import { HealthAssessment } from "@/components/health/health-assessment";
import { ConsultationSection } from "@/components/health/consultation-section";
import { Footer } from "@/components/ui/footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <ServicesSection />
        <HealthAssessment />
        <ConsultationSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;