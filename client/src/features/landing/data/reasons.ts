export type GraceCareReason = {
  id: string;
  title: string;
  description: string;
};

export const graceCareReasons: GraceCareReason[] = [
  {
    id: "seven-departments",
    title: "Seven departments under one roof.",
    description:
      "From general medicine and maternity care to laboratory, imaging and emergency services, our departments work side by side, so related care does not mean travelling between separate facilities.",
  },
  {
    id: "connected-care",
    title: "Care that is connected.",
    description:
      "Our departments work from one hospital system, so the clinicians caring for you can see your history and test results instead of starting again at every visit.",
  },
  {
    id: "personal-enquiries",
    title: "A person, not a booking maze",
    description:
      "Send an appointment enquiry and a member of our team will contact you by your preferred method to arrange a convenient time.",
  },
  {
    id: "privacy",
    title: "Your privacy, from the first contact",
    description:
      "Our enquiry form asks only for what we need to reach you. Your medical details are discussed in confidence with our clinical staff, never collected through a public website.",
  },
];