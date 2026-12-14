export type ClinicalLead = {
  id: string;
  name: string;
  role: string;
  departmentId: string;
  summary: string;
};

export const clinicalLeads: ClinicalLead[] = [
  {
    id: "ifeoma-adekanbi",
    name: "Dr. Ifeoma Adekanbi",
    role: "Consultant Physician",
    departmentId: "general-medicine",
    summary:
      "Leads adult medical care, from first consultations to the long-term management of conditions such as hypertension and diabetes.",
  },
  {
    id: "osaretin-ugbesia",
    name: "Dr. Osaretin Ugbesia",
    role: "Consultant Obstetrician & Gynaecologist",
    departmentId: "obstetrics-gynaecology",
    summary:
      "Oversees antenatal care, childbirth and women's reproductive health services.",
  },
  {
    id: "halima-danbaba",
    name: "Dr. Halima Danbaba",
    role: "Consultant Paediatrician",
    departmentId: "paediatrics",
    summary:
      "Leads care for infants, children and adolescents, working closely with parents at every stage.",
  },
  {
    id: "tobenna-ezeakor",
    name: "Dr. Tobenna Ezeakor",
    role: "Consultant General Surgeon",
    departmentId: "surgery",
    summary:
      "Leads surgical assessment, operations and recovery planning for patients needing surgical care.",
  },
  {
    id: "eseosa-ikponmwonsa",
    name: "Dr. Eseosa Ikponmwonsa",
    role: "Consultant Chemical Pathologist",
    departmentId: "laboratory-services",
    summary:
      "Oversees laboratory investigations and the quality of the results our clinicians rely on.",
  },
  {
    id: "adeolu-fagbemiro",
    name: "Dr. Adeolu Fagbemiro",
    role: "Consultant Radiologist",
    departmentId: "radiology-imaging",
    summary:
      "Leads medical imaging and reports the findings that guide diagnosis and treatment.",
  },
  {
    id: "nkemdirim-akpati",
    name: "Dr. Nkemdirim Akpati",
    role: "Emergency Physician",
    departmentId: "emergency-care",
    summary:
      "Leads the assessment and stabilisation of patients with urgent medical needs.",
  },
];