import { Heart, Brain, Stethoscope, Calendar, FileText, Shield } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const services = [
  {
    icon: Heart,
    title: "Health Assessment",
    description: "Comprehensive health evaluation based on your symptoms, medical history, and lifestyle factors.",
    color: "bg-gradient-primary",
    action: "Start Assessment"
  },
  {
    icon: Brain,
    title: "Symptom Analysis",
    description: "Advanced AI-powered symptom checker that provides accurate health insights and recommendations.",
    color: "bg-gradient-wellness",
    action: "Check Symptoms"
  },
  {
    icon: Stethoscope,
    title: "Doctor Consultation",
    description: "Connect with certified healthcare professionals for personalized medical advice and treatment plans.",
    color: "bg-secondary",
    action: "Book Consultation"
  },
  {
    icon: Calendar,
    title: "Health Tracking",
    description: "Monitor your health metrics, medications, and appointments in one centralized dashboard.",
    color: "bg-warning",
    action: "Track Health"
  },
  {
    icon: FileText,
    title: "Medical Records",
    description: "Secure storage and management of your complete medical history and health documents.",
    color: "bg-gradient-wellness",
    action: "View Records"
  },
  {
    icon: Shield,
    title: "Privacy & Security",
    description: "Bank-level encryption and HIPAA compliance ensure your health data remains completely private.",
    color: "bg-gradient-primary",
    action: "Learn More"
  }
];

export const ServicesSection = () => {
  const { toast } = useToast();

  const handleServiceClick = (serviceTitle: string) => {
    switch (serviceTitle) {
      case "Health Assessment":
        document.getElementById('assessment')?.scrollIntoView({ behavior: 'smooth' });
        break;
      case "Symptom Analysis":
        toast({
          title: "Symptom Checker",
          description: "Loading intelligent symptom analysis tool...",
        });
        // Navigate to symptom checker
        break;
      case "Doctor Consultation":
        toast({
          title: "Doctor Consultation",
          description: "Connecting you with healthcare professionals...",
        });
        // Navigate to consultation booking
        break;
      case "Health Tracking":
        toast({
          title: "Health Dashboard", 
          description: "Opening your personalized health tracking dashboard...",
        });
        // Navigate to health dashboard
        break;
      case "Medical Records":
        toast({
          title: "Medical Records",
          description: "Accessing your secure medical records...",
        });
        // Navigate to medical records
        break;
      default:
        toast({
          title: "Coming Soon",
          description: "This feature will be available soon!",
        });
    }
  };
  return (
    <section id="services" className="py-20 bg-gradient-to-b from-background to-muted/30">
      <div className="container px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Comprehensive Health Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our intelligent platform combines advanced AI technology with medical expertise 
            to provide you with personalized healthcare solutions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <Card 
                key={index} 
                className="group bg-gradient-card border-border/50 hover:border-primary/20 transition-all duration-500 hover:shadow-hover hover:-translate-y-2"
              >
                <CardHeader className="pb-4">
                  <div className={`w-14 h-14 rounded-xl ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-xl font-bold text-card-foreground group-hover:text-primary transition-colors">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <CardDescription className="text-muted-foreground mb-6 leading-relaxed">
                    {service.description}
                  </CardDescription>
                  <Button 
                    variant="outline" 
                    className="w-full border-primary/20 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                    onClick={() => handleServiceClick(service.title)}
                  >
                    {service.action}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};