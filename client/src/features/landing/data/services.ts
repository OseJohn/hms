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
      "Consultations, health assessments and ongoing care for a wide range of medical conditions.",
  },
  {
    id: "obstetrics-gynaecology",
    name: "Obstetrics & Gynaecology",
    description:
      "Care for women's health, including antenatal care, reproductive health and support through pregnancy and childbirth.",
  },
  {
    id: "paediatrics",
    name: "Paediatrics",
    description:
      "Healthcare for infants, children and adolescents, with attention to the needs of both the child and the family.",
  },
  {
    id: "surgery",
    name: "Surgery",
    description:
      "Surgical consultations, assessments, procedures and follow-up care, with support before and after treatment.",
  },
  {
    id: "laboratory-services",
    name: "Laboratory Services",
    description:
      "Laboratory investigations that support accurate diagnosis and help guide treatment decisions.",
  },
  {
    id: "radiology-imaging",
    name: "Radiology & Imaging",
    description:
      "Medical imaging that helps clinicians diagnose conditions and plan care.",
  },
  {
    id: "emergency-care",
    name: "Emergency Care",
    description:
      "Assessment and treatment for urgent medical needs, with prompt referral to the right department when further care is needed.",
  },
];