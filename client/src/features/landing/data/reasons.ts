export type GraceCareReason = {
  id: string;
  title: string;
  description: string;
};

export const graceCareReasons: GraceCareReason[] = [
  {
    id: "seven-departments",
    title: "Seven departments in one place",
    description:
      "GraceCare is planned around seven departments, from general medicine and maternity care to laboratory, imaging and emergency services, so related care does not mean travelling between separate facilities.",
  },
  {
    id: "connected-care",
    title: "Care that is connected",
    description:
      "Departments are being planned to work from one hospital system, so the people caring for you can see what has already been done instead of starting again each time.",
  },
  {
    id: "personal-enquiries",
    title: "A person, not a booking maze",
    description:
      "When you send an appointment enquiry, a member of staff contacts you by your preferred method to arrange it with you.",
  },
  {
    id: "privacy",
    title: "Privacy from the first contact",
    description:
      "Our enquiry form asks only for what we need to reach you. Medical details are discussed with clinical staff, not collected through a public website.",
  },
];