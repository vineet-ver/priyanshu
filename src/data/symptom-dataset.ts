export interface SymptomData {
  symptom: string
  possible_conditions: string[]
  advisory: {
    self_care: string[]
    medications: string[]
    when_to_see_doctor: string
  }
  severity_indicators: {
    low: string[]
    medium: string[]
    high: string[]
  }
}

export const SYMPTOM_DATASET: SymptomData[] = [
  {
    symptom: "Fever",
    possible_conditions: ["Common Cold", "Flu", "Malaria", "COVID-19", "Bacterial Infection"],
    advisory: {
      self_care: [
        "Stay hydrated with plenty of fluids",
        "Take adequate rest and sleep",
        "Use cool compresses if temperature is high",
        "Wear light, breathable clothing",
        "Monitor temperature regularly"
      ],
      medications: [
        "Paracetamol/Acetaminophen (for fever reduction)",
        "Ibuprofen (anti-inflammatory)",
        "ORS (if dehydration symptoms)"
      ],
      when_to_see_doctor: "If fever persists >3 days, exceeds 103°F (39.4°C), or accompanied by severe symptoms"
    },
    severity_indicators: {
      low: ["99-100.4°F", "mild discomfort", "able to function normally"],
      medium: ["100.5-102°F", "moderate discomfort", "affecting daily activities"],
      high: [">103°F", "severe discomfort", "difficulty breathing", "confusion"]
    }
  },
  {
    symptom: "Cough",
    possible_conditions: ["Common Cold", "Bronchitis", "Asthma", "Pneumonia", "Allergies"],
    advisory: {
      self_care: [
        "Drink warm fluids like tea or warm water",
        "Use honey in warm water (not for children under 1 year)",
        "Avoid cold drinks and smoking",
        "Use humidifier or steam inhalation",
        "Stay hydrated"
      ],
      medications: [
        "Dextromethorphan syrup (for dry cough)",
        "Guaifenesin (for productive cough)",
        "Throat lozenges",
        "Antihistamines (if allergy-related)"
      ],
      when_to_see_doctor: "If cough lasts >2 weeks, produces blood, or accompanied by high fever"
    },
    severity_indicators: {
      low: ["occasional dry cough", "no blood", "mild throat irritation"],
      medium: ["persistent cough", "disrupts sleep", "produces mucus"],
      high: ["coughing up blood", "severe chest pain", "difficulty breathing"]
    }
  },
  {
    symptom: "Headache",
    possible_conditions: ["Tension Headache", "Migraine", "Sinusitis", "Hypertension", "Dehydration"],
    advisory: {
      self_care: [
        "Rest in a quiet, dark room",
        "Apply cold or warm compresses",
        "Stay hydrated",
        "Practice relaxation techniques",
        "Maintain regular sleep schedule"
      ],
      medications: [
        "Paracetamol/Acetaminophen",
        "Ibuprofen",
        "Aspirin (if not contraindicated)"
      ],
      when_to_see_doctor: "If sudden severe headache, accompanied by neck stiffness, fever, or vision changes"
    },
    severity_indicators: {
      low: ["mild discomfort", "manageable pain", "no other symptoms"],
      medium: ["moderate pain", "affects concentration", "some sensitivity to light"],
      high: ["severe pain", "sudden onset", "vision changes", "neck stiffness"]
    }
  },
  {
    symptom: "Stomach Pain",
    possible_conditions: ["Indigestion", "Gastritis", "Food Poisoning", "Appendicitis", "IBS"],
    advisory: {
      self_care: [
        "Eat bland foods (BRAT diet)",
        "Stay hydrated with clear fluids",
        "Apply heat pad to abdomen",
        "Avoid spicy and fatty foods",
        "Rest and avoid stress"
      ],
      medications: [
        "Antacids (for acid-related pain)",
        "ORS (if vomiting/diarrhea)",
        "Simethicone (for gas-related pain)"
      ],
      when_to_see_doctor: "If severe pain, vomiting blood, fever, or pain moves to lower right abdomen"
    },
    severity_indicators: {
      low: ["mild cramping", "manageable discomfort", "no fever"],
      medium: ["moderate pain", "nausea", "affects appetite"],
      high: ["severe pain", "vomiting", "fever", "unable to move comfortably"]
    }
  },
  {
    symptom: "Sore Throat",
    possible_conditions: ["Viral Infection", "Strep Throat", "Tonsillitis", "Allergies", "Acid Reflux"],
    advisory: {
      self_care: [
        "Gargle with warm salt water",
        "Drink warm liquids",
        "Use throat lozenges",
        "Avoid irritants like smoke",
        "Rest your voice"
      ],
      medications: [
        "Throat lozenges with benzocaine",
        "Ibuprofen (anti-inflammatory)",
        "Paracetamol (pain relief)"
      ],
      when_to_see_doctor: "If severe pain, difficulty swallowing, high fever, or white patches on throat"
    },
    severity_indicators: {
      low: ["mild scratchiness", "slight discomfort when swallowing"],
      medium: ["moderate pain", "difficulty swallowing", "swollen glands"],
      high: ["severe pain", "unable to swallow", "high fever", "white patches"]
    }
  },
  {
    symptom: "Fatigue",
    possible_conditions: ["Lack of Sleep", "Stress", "Anemia", "Thyroid Issues", "Depression"],
    advisory: {
      self_care: [
        "Ensure adequate sleep (7-9 hours)",
        "Maintain regular exercise routine",
        "Eat balanced, nutritious meals",
        "Manage stress levels",
        "Stay hydrated"
      ],
      medications: [
        "Multivitamins (if nutritional deficiency)",
        "Iron supplements (if anemia suspected)"
      ],
      when_to_see_doctor: "If persistent fatigue for >2 weeks, unexplained weight loss, or affecting daily life"
    },
    severity_indicators: {
      low: ["mild tiredness", "occasional", "improves with rest"],
      medium: ["persistent tiredness", "affects concentration", "daily activities impacted"],
      high: ["extreme exhaustion", "unable to perform daily tasks", "accompanied by other symptoms"]
    }
  },
  {
    symptom: "Nausea",
    possible_conditions: ["Food Poisoning", "Gastroenteritis", "Pregnancy", "Motion Sickness", "Medications"],
    advisory: {
      self_care: [
        "Eat small, frequent meals",
        "Avoid strong odors",
        "Try ginger tea or ginger supplements",
        "Stay hydrated with clear fluids",
        "Get fresh air"
      ],
      medications: [
        "Ginger supplements",
        "Dramamine (for motion sickness)",
        "ORS (if vomiting)"
      ],
      when_to_see_doctor: "If persistent vomiting, signs of dehydration, or accompanied by severe abdominal pain"
    },
    severity_indicators: {
      low: ["mild queasiness", "no vomiting", "able to keep fluids down"],
      medium: ["moderate nausea", "occasional vomiting", "decreased appetite"],
      high: ["severe nausea", "frequent vomiting", "unable to keep fluids down"]
    }
  },
  {
    symptom: "Dizziness",
    possible_conditions: ["Low Blood Pressure", "Dehydration", "Inner Ear Problems", "Medication Side Effects"],
    advisory: {
      self_care: [
        "Sit or lie down immediately",
        "Stay hydrated",
        "Avoid sudden movements",
        "Eat regular meals",
        "Avoid alcohol"
      ],
      medications: [
        "ORS (if dehydration)",
        "Avoid sedating medications"
      ],
      when_to_see_doctor: "If frequent episodes, accompanied by chest pain, or after head injury"
    },
    severity_indicators: {
      low: ["mild lightheadedness", "occasional", "improves with sitting"],
      medium: ["moderate dizziness", "affects balance", "needs to hold onto objects"],
      high: ["severe vertigo", "falling", "accompanied by fainting or chest pain"]
    }
  },
  {
    symptom: "Chest Pain",
    possible_conditions: ["Muscle Strain", "Acid Reflux", "Anxiety", "Heart Problems", "Lung Issues"],
    advisory: {
      self_care: [
        "Rest and avoid strenuous activity",
        "Apply heat for muscle-related pain",
        "Practice relaxation techniques",
        "Avoid caffeine and alcohol"
      ],
      medications: [
        "Antacids (if acid reflux suspected)",
        "Ibuprofen (for muscle pain, if no heart condition)"
      ],
      when_to_see_doctor: "IMMEDIATELY if severe, crushing pain, or accompanied by shortness of breath, sweating, or nausea"
    },
    severity_indicators: {
      low: ["mild discomfort", "muscle-related", "improves with rest"],
      medium: ["moderate pain", "affects breathing", "persists"],
      high: ["severe crushing pain", "radiates to arm/jaw", "shortness of breath", "sweating"]
    }
  },
  {
    symptom: "Skin Rash",
    possible_conditions: ["Allergic Reaction", "Eczema", "Contact Dermatitis", "Viral Infection", "Fungal Infection"],
    advisory: {
      self_care: [
        "Keep area clean and dry",
        "Avoid scratching",
        "Use mild, fragrance-free products",
        "Apply cool compresses",
        "Identify and avoid triggers"
      ],
      medications: [
        "Calamine lotion",
        "Hydrocortisone cream (1%)",
        "Antihistamines (for itching)",
        "Moisturizers"
      ],
      when_to_see_doctor: "If widespread, accompanied by fever, or shows signs of infection"
    },
    severity_indicators: {
      low: ["small area", "mild itching", "no other symptoms"],
      medium: ["moderate area", "significant itching", "some swelling"],
      high: ["widespread", "severe itching", "fever", "difficulty breathing"]
    }
  }
]

// Symptom analysis algorithm
export const analyzeSymptoms = (
  symptoms: string[], 
  duration: string, 
  severity: 'low' | 'medium' | 'high'
) => {
  const matchedSymptoms = SYMPTOM_DATASET.filter(data => 
    symptoms.some(symptom => 
      data.symptom.toLowerCase().includes(symptom.toLowerCase()) ||
      symptom.toLowerCase().includes(data.symptom.toLowerCase())
    )
  )

  if (matchedSymptoms.length === 0) {
    return {
      condition: "Unable to determine",
      recommendations: "Please consult with a healthcare professional for proper evaluation.",
      urgency: "medium",
      medications: [],
      selfCare: ["Rest", "Stay hydrated", "Monitor symptoms"]
    }
  }

  // Combine all possible conditions
  const allConditions = [...new Set(matchedSymptoms.flatMap(s => s.possible_conditions))]
  
  // Combine recommendations
  const allSelfCare = [...new Set(matchedSymptoms.flatMap(s => s.advisory.self_care))]
  const allMedications = [...new Set(matchedSymptoms.flatMap(s => s.advisory.medications))]
  
  // Determine urgency based on severity and duration
  let urgency: 'low' | 'medium' | 'high' = 'low'
  
  if (severity === 'high') {
    urgency = 'high'
  } else if (severity === 'medium' || duration === 'long') {
    urgency = 'medium'
  }

  // Check for high-urgency indicators
  const hasHighUrgencySymptoms = matchedSymptoms.some(symptom => 
    symptom.advisory.when_to_see_doctor.toLowerCase().includes('immediately') ||
    symptom.advisory.when_to_see_doctor.toLowerCase().includes('emergency')
  )

  if (hasHighUrgencySymptoms) {
    urgency = 'high'
  }

  return {
    condition: allConditions.slice(0, 3).join(', ') || "General health concern",
    recommendations: matchedSymptoms[0]?.advisory.when_to_see_doctor || "Monitor symptoms and consult healthcare provider if concerned",
    urgency,
    medications: allMedications.slice(0, 3),
    selfCare: allSelfCare.slice(0, 5)
  }
}