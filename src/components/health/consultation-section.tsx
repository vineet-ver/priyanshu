import { Video, Calendar, Clock, Star, ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const doctors = [
  {
    name: "Dr. Sarah Mitchell",
    specialty: "Internal Medicine",
    rating: 4.9,
    reviews: 127,
    availability: "Available Today",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=face",
    consultationFee: "$75"
  },
  {
    name: "Dr. Michael Chen",
    specialty: "Cardiology",
    rating: 4.8,
    reviews: 89,
    availability: "Next Available: 2:00 PM",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face",
    consultationFee: "$95"
  },
  {
    name: "Dr. Emma Rodriguez",
    specialty: "Family Medicine",
    rating: 4.9,
    reviews: 156,
    availability: "Available Now",
    image: "https://images.unsplash.com/photo-1594824475317-95c4b90ce2a8?w=400&h=400&fit=crop&crop=face",
    consultationFee: "$65"
  }
];

export const ConsultationSection = () => {
  return (
    <section id="consultation" className="py-20 bg-background">
      <div className="container px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Expert Medical Consultations
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Connect with certified healthcare professionals from the comfort of your home. 
            Get professional medical advice through secure video consultations.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {doctors.map((doctor, index) => (
            <Card key={index} className="group bg-gradient-card border-border/50 hover:border-primary/20 transition-all duration-500 hover:shadow-hover">
              <CardHeader className="text-center pb-4">
                <div className="w-24 h-24 mx-auto rounded-full overflow-hidden mb-4 ring-4 ring-primary/10 group-hover:ring-primary/20 transition-all">
                  <img 
                    src={doctor.image} 
                    alt={doctor.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardTitle className="text-xl font-bold text-card-foreground">
                  {doctor.name}
                </CardTitle>
                <CardDescription className="text-primary font-medium">
                  {doctor.specialty}
                </CardDescription>
                <div className="flex items-center justify-center space-x-2 mt-2">
                  <Star className="w-4 h-4 fill-warning text-warning" />
                  <span className="text-sm font-medium text-foreground">{doctor.rating}</span>
                  <span className="text-sm text-muted-foreground">({doctor.reviews} reviews)</span>
                </div>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <div className="space-y-2">
                  <Badge 
                    variant={doctor.availability.includes("Available") ? "default" : "secondary"}
                    className={doctor.availability.includes("Available") ? "bg-wellness text-wellness-foreground" : ""}
                  >
                    <Clock className="w-3 h-3 mr-1" />
                    {doctor.availability}
                  </Badge>
                  <p className="text-2xl font-bold text-primary">{doctor.consultationFee}</p>
                  <p className="text-sm text-muted-foreground">per consultation</p>
                </div>
                <Button className="w-full bg-gradient-primary hover:bg-primary-dark group-hover:shadow-medical transition-all duration-300">
                  <Video className="w-4 h-4 mr-2" />
                  Book Consultation
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <Card className="text-center p-6 bg-gradient-wellness/10 border-wellness/20">
            <Video className="w-12 h-12 text-wellness mx-auto mb-4" />
            <h3 className="font-semibold text-lg text-card-foreground mb-2">Secure Video Calls</h3>
            <p className="text-sm text-muted-foreground">HIPAA-compliant video consultations with end-to-end encryption</p>
          </Card>
          
          <Card className="text-center p-6 bg-gradient-primary/10 border-primary/20">
            <Calendar className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="font-semibold text-lg text-card-foreground mb-2">Flexible Scheduling</h3>
            <p className="text-sm text-muted-foreground">Book appointments that fit your schedule, including same-day availability</p>
          </Card>
          
          <Card className="text-center p-6 bg-gradient-wellness/10 border-wellness/20">
            <Star className="w-12 h-12 text-wellness mx-auto mb-4" />
            <h3 className="font-semibold text-lg text-card-foreground mb-2">Expert Care</h3>
            <p className="text-sm text-muted-foreground">Board-certified physicians with years of experience and excellent ratings</p>
          </Card>
        </div>

        <div className="text-center mt-12">
          <Button size="lg" className="bg-gradient-primary hover:bg-primary-dark shadow-medical">
            View All Doctors
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};