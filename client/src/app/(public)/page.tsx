import { Hero } from "@/features/landing/components/hero";
import { About } from "@/features/landing/components/about";
import { Services } from "@/features/landing/components/services";
import { WhyGraceCare } from "@/features/landing/components/why-gracecare";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <Services />
      <WhyGraceCare />
    </main>
  );
}