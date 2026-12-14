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
      "We place each patient's dignity, needs and wellbeing at the centre of the care experience.",
  },
  {
    id: "professionalism",
    number: "02",
    title: "Professional standards",
    description:
      "We practise responsibly, with integrity and accountability across every area of healthcare.",
  },
  {
    id: "compassion",
    number: "03",
    title: "Compassionate service",
    description:
      "We treat patients and their families with kindness, respect and understanding.",
  },
  {
    id: "continuous-improvement",
    number: "04",
    title: "Continuous improvement",
    description:
      "We keep learning, improving our processes and making thoughtful use of technology to support care.",
  },
];