import { SectionLink } from "@/components/navigation/section-link";
import { medicalServices } from "@/features/landing/data/services";

export function Services() {
  return (
    <section id="services" className="section-padding bg-surface-secondary">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.16em] text-accent-text">
            Our Departments
          </span>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-heading md:text-4xl">
            Healthcare services designed around your needs.
          </h2>

          <p className="mt-5 text-base leading-8 text-muted">
            GraceCare brings several areas of healthcare together under one
            roof, so patients receive coordinated, patient-centred support.
          </p>
        </div>

         <div className="mt-14 flex flex-wrap justify-center gap-6">
          {medicalServices.map((service, index) => (
            <article
              key={service.id}
                className="group w-full rounded-xl border border-border bg-surface p-7 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
            >
              <div
                aria-hidden="true"
                className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface-secondary text-sm font-bold text-accent-text transition-colors duration-200 group-hover:bg-brand-teal group-hover:text-white"
              >
                {String(index + 1).padStart(2, "0")}
              </div>

              <h3 className="mt-6 text-xl font-bold text-heading">
                {service.name}
              </h3>

              <p className="mt-3 text-sm leading-7 text-muted">
                {service.description}
              </p>

              <SectionLink
                href="/#appointment"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent-text transition-colors hover:text-heading focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-text"
              >
                Make an enquiry
                <span className="sr-only"> about {service.name}</span>
                <span aria-hidden="true">→</span>
              </SectionLink>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}