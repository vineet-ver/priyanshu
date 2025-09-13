import { ArrowRight, Shield, Clock, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Image from "next/image";
import heroImage from "@/assets/hero-medical.jpg";

export const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src={heroImage}
          alt="Medical professionals and modern healthcare"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-wellness/80" />
      </div>

      <div className="container relative z-10 px-4 py-20">
        <div className="max-w-4xl mx-auto text-center text-primary-foreground">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Smart Health
            <span className="block text-wellness-light">Advisory System</span>
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 text-primary-foreground/90 max-w-3xl mx-auto leading-relaxed">
            Get personalized health assessments, symptom analysis, and professional consultations 
            all in one intelligent platform designed for your wellbeing.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              size="lg" 
              className="bg-wellness hover:bg-wellness/90 text-wellness-foreground shadow-wellness hover:shadow-hover transition-all duration-300 px-8 py-6 text-lg"
              onClick={() => {
                document.getElementById('assessment')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Start Health Assessment
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 backdrop-blur-sm px-8 py-6 text-lg"
              onClick={() => {
                document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Learn More
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <Card className="bg-card/10 backdrop-blur-sm border-primary-foreground/20 p-6 text-center">
              <Shield className="w-8 h-8 text-wellness-light mx-auto mb-3" />
              <h3 className="text-2xl font-bold text-primary-foreground mb-1">99.9%</h3>
              <p className="text-primary-foreground/80 text-sm">Secure & Private</p>
            </Card>
            
            <Card className="bg-card/10 backdrop-blur-sm border-primary-foreground/20 p-6 text-center">
              <Clock className="w-8 h-8 text-wellness-light mx-auto mb-3" />
              <h3 className="text-2xl font-bold text-primary-foreground mb-1">24/7</h3>
              <p className="text-primary-foreground/80 text-sm">Available Support</p>
            </Card>
            
            <Card className="bg-card/10 backdrop-blur-sm border-primary-foreground/20 p-6 text-center">
              <Users className="w-8 h-8 text-wellness-light mx-auto mb-3" />
              <h3 className="text-2xl font-bold text-primary-foreground mb-1">50K+</h3>
              <p className="text-primary-foreground/80 text-sm">Trusted Users</p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};