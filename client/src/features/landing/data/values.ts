export type GraceCareValue = {
  id: string;
  number: string;
  title: string;
  description: string;
};

export const graceCareValues: GraceCareValue[] = [
  {
    id: "patient-centred",
    number: "01",
    title: "Patient-centred approach",
    description:
      "We aim to place each patient's dignity, needs and wellbeing at the centre of the care experience.",
  },
  {
    id: "professionalism",
    number: "02",
    title: "Professional standards",
    description:
      "We value responsible practice, integrity and accountability across every area of healthcare.",
  },
  {
    id: "compassion",
    number: "03",
    title: "Compassionate service",
    description:
      "We believe patients and their families should be treated with kindness, respect and understanding.",
  },
  {
    id: "continuous-improvement",
    number: "04",
    title: "Continuous improvement",
    description:
      "We aspire to learn, improve our processes and make thoughtful use of technology to support care.",
  },
];