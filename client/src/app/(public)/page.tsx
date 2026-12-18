import { Hero } from "@/features/landing/components/hero";
import { About } from "@/features/landing/components/about";
import { Services } from "@/features/landing/components/services";
import { WhyGraceCare } from "@/features/landing/components/why-gracecare";
import { MedicalTeam } from "@/features/landing/components/medical-team";
import { Appointment } from "@/features/landing/components/appointment";
import { Contact } from "@/features/landing/components/contact";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <Services />
      <WhyGraceCare />
      <MedicalTeam />
      <Appointment />
      <Contact />
    </main>
  );
}