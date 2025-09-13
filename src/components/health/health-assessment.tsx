import { useState } from "react";
import { ChevronRight, User, Calendar, Activity, AlertCircle, Download } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";

const assessmentSteps = [
  {
    id: 1,
    title: "Personal Information",
    icon: User,
    description: "Basic details about you"
  },
  {
    id: 2,
    title: "Health History",
    icon: Calendar,
    description: "Medical background and conditions"
  },
  {
    id: 3,
    title: "Current Symptoms",
    icon: Activity,
    description: "What you're experiencing now"
  },
  {
    id: 4,
    title: "Risk Assessment",
    icon: AlertCircle,
    description: "Evaluation and recommendations"
  }
];

const symptoms = [
  "Fever", "Headache", "Cough", "Fatigue", "Nausea", "Dizziness",
  "Chest Pain", "Shortness of Breath", "Joint Pain", "Skin Rash"
];

export const HealthAssessment = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    age: "",
    gender: "",
    height: "",
    weight: "",
    conditions: [] as string[],
    symptoms: [] as string[],
    severity: ""
  });

  const progress = (currentStep / assessmentSteps.length) * 100;

  const handleNext = () => {
    if (currentStep < assessmentSteps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSymptomChange = (symptom: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        symptoms: [...prev.symptoms, symptom]
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        symptoms: prev.symptoms.filter(s => s !== symptom)
      }));
    }
  };

  const handleDownloadReport = () => {
    // Generate PDF report
    const reportData = {
      personalInfo: {
        age: formData.age,
        gender: formData.gender,
        height: formData.height,
        weight: formData.weight
      },
      conditions: formData.conditions,
      symptoms: formData.symptoms,
      severity: formData.severity,
      assessment: "Based on your responses, we recommend consulting with a healthcare professional for a comprehensive evaluation.",
      date: new Date().toLocaleDateString()
    };

    // Create downloadable content
    const reportContent = `
HEALTH ASSESSMENT REPORT
Generated on: ${reportData.date}

PERSONAL INFORMATION:
- Age: ${reportData.personalInfo.age} years
- Gender: ${reportData.personalInfo.gender}
- Height: ${reportData.personalInfo.height} cm
- Weight: ${reportData.personalInfo.weight} kg

MEDICAL CONDITIONS:
${reportData.conditions.length > 0 ? reportData.conditions.join(', ') : 'None reported'}

CURRENT SYMPTOMS:
${reportData.symptoms.length > 0 ? reportData.symptoms.join(', ') : 'None reported'}
${reportData.severity ? `Severity: ${reportData.severity}` : ''}

ASSESSMENT:
${reportData.assessment}

RECOMMENDATIONS:
- Schedule a routine check-up with your primary care physician
- Monitor your symptoms and track any changes  
- Maintain a healthy lifestyle with regular exercise and balanced nutrition
- Consider follow-up assessment in 3-6 months

DISCLAIMER: This report is for informational purposes only and should not replace professional medical advice.
    `;

    // Create and download file
    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `health-assessment-report-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);

    toast({
      title: "Report Downloaded",
      description: "Your health assessment report has been downloaded successfully.",
    });
  };

  return (
    <section id="assessment" className="py-20 bg-muted/20">
      <div className="container px-4 max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Health Assessment
          </h2>
          <p className="text-xl text-muted-foreground">
            Get personalized health insights in just a few minutes
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            {assessmentSteps.map((step) => {
              const IconComponent = step.icon;
              const isActive = step.id === currentStep;
              const isCompleted = step.id < currentStep;
              
              return (
                <div key={step.id} className="flex flex-col items-center">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                    isActive 
                      ? 'bg-primary border-primary text-primary-foreground shadow-medical' 
                      : isCompleted 
                        ? 'bg-wellness border-wellness text-wellness-foreground'
                        : 'bg-background border-border text-muted-foreground'
                  }`}>
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <span className={`text-xs mt-2 font-medium ${
                    isActive ? 'text-primary' : isCompleted ? 'text-wellness' : 'text-muted-foreground'
                  }`}>
                    {step.title}
                  </span>
                </div>
              );
            })}
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <Card className="shadow-card border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center text-2xl">
              {assessmentSteps[currentStep - 1]?.title}
            </CardTitle>
            <CardDescription>
              {assessmentSteps[currentStep - 1]?.description}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Step 1: Personal Information */}
            {currentStep === 1 && (
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="age">Age</Label>
                  <Input 
                    id="age" 
                    type="number" 
                    placeholder="Enter your age"
                    value={formData.age}
                    onChange={(e) => setFormData(prev => ({ ...prev, age: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Gender</Label>
                  <RadioGroup 
                    value={formData.gender}
                    onValueChange={(value) => setFormData(prev => ({ ...prev, gender: value }))}
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="male" id="male" />
                      <Label htmlFor="male">Male</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="female" id="female" />
                      <Label htmlFor="female">Female</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="other" id="other" />
                      <Label htmlFor="other">Other</Label>
                    </div>
                  </RadioGroup>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="height">Height (cm)</Label>
                  <Input 
                    id="height" 
                    type="number" 
                    placeholder="Enter your height"
                    value={formData.height}
                    onChange={(e) => setFormData(prev => ({ ...prev, height: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="weight">Weight (kg)</Label>
                  <Input 
                    id="weight" 
                    type="number" 
                    placeholder="Enter your weight"
                    value={formData.weight}
                    onChange={(e) => setFormData(prev => ({ ...prev, weight: e.target.value }))}
                  />
                </div>
              </div>
            )}

            {/* Step 2: Health History */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div>
                  <Label className="text-base font-medium mb-4 block">
                    Do you have any of the following medical conditions?
                  </Label>
                  <div className="grid md:grid-cols-2 gap-4">
                    {["Diabetes", "Hypertension", "Heart Disease", "Asthma", "Allergies", "Arthritis"].map((condition) => (
                      <div key={condition} className="flex items-center space-x-3">
                        <Checkbox 
                          id={condition}
                          checked={formData.conditions.includes(condition)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setFormData(prev => ({
                                ...prev,
                                conditions: [...prev.conditions, condition]
                              }));
                            } else {
                              setFormData(prev => ({
                                ...prev,
                                conditions: prev.conditions.filter(c => c !== condition)
                              }));
                            }
                          }}
                        />
                        <Label htmlFor={condition} className="text-sm font-normal cursor-pointer">
                          {condition}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Current Symptoms */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div>
                  <Label className="text-base font-medium mb-4 block">
                    Select any symptoms you're currently experiencing:
                  </Label>
                  <div className="grid md:grid-cols-2 gap-4">
                    {symptoms.map((symptom) => (
                      <div key={symptom} className="flex items-center space-x-3">
                        <Checkbox 
                          id={symptom}
                          checked={formData.symptoms.includes(symptom)}
                          onCheckedChange={(checked) => handleSymptomChange(symptom, !!checked)}
                        />
                        <Label htmlFor={symptom} className="text-sm font-normal cursor-pointer">
                          {symptom}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {formData.symptoms.length > 0 && (
                  <div className="space-y-2">
                    <Label>How would you rate the severity of your symptoms?</Label>
                    <RadioGroup 
                      value={formData.severity}
                      onValueChange={(value) => setFormData(prev => ({ ...prev, severity: value }))}
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="mild" id="mild" />
                        <Label htmlFor="mild">Mild</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="moderate" id="moderate" />
                        <Label htmlFor="moderate">Moderate</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="severe" id="severe" />
                        <Label htmlFor="severe">Severe</Label>
                      </div>
                    </RadioGroup>
                  </div>
                )}
              </div>
            )}

            {/* Step 4: Results */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <div className="bg-gradient-wellness/10 border border-wellness/20 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-wellness mb-3">Assessment Complete</h3>
                  <p className="text-muted-foreground mb-4">
                    Based on your responses, here are your personalized health recommendations:
                  </p>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start space-x-2">
                      <ChevronRight className="w-4 h-4 text-wellness mt-0.5 flex-shrink-0" />
                      <span>Consider scheduling a routine check-up with your primary care physician</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <ChevronRight className="w-4 h-4 text-wellness mt-0.5 flex-shrink-0" />
                      <span>Monitor your symptoms and track any changes</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <ChevronRight className="w-4 h-4 text-wellness mt-0.5 flex-shrink-0" />
                      <span>Maintain a healthy lifestyle with regular exercise and balanced nutrition</span>
                    </li>
                  </ul>
                </div>
                <Button 
                  className="w-full bg-gradient-primary hover:bg-primary-dark"
                  onClick={handleDownloadReport}
                >
                  Download Full Report
                </Button>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-6">
              <Button 
                variant="outline" 
                onClick={handlePrevious}
                disabled={currentStep === 1}
              >
                Previous
              </Button>
              <Button 
                onClick={handleNext}
                disabled={currentStep === assessmentSteps.length}
                className="bg-gradient-primary hover:bg-primary-dark"
              >
                {currentStep === assessmentSteps.length ? 'Complete' : 'Next Step'}
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};