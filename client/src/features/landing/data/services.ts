export type MedicalService = {
  id: string;
  name: string;
  description: string;
};

export const medicalServices: MedicalService[] = [
  {
    id: "general-medicine",
    name: "General Medicine",
    description:
      "A planned department for general medical consultations, health assessments and ongoing patient care.",
  },
  {
    id: "obstetrics-gynaecology",
    name: "Obstetrics & Gynaecology",
    description:
      "A planned department focused on women's health, reproductive healthcare and maternity-related services.",
  },
  {
    id: "paediatrics",
    name: "Paediatrics",
    description:
      "A planned department dedicated to healthcare for infants, children and adolescents.",
  },
  {
    id: "surgery",
    name: "Surgery",
    description:
      "A planned department responsible for surgical consultations, assessments and related care.",
  },
  {
    id: "laboratory-services",
    name: "Laboratory Services",
    description:
      "A planned department supporting healthcare assessments through appropriate laboratory investigations.",
  },
  {
    id: "radiology-imaging",
    name: "Radiology & Imaging",
    description:
      "A planned department focused on medical imaging and diagnostic support.",
  },
  {
    id: "emergency-care",
    name: "Emergency Care",
    description:
      "A planned department intended to support the assessment and management of urgent medical needs.",
  },
];