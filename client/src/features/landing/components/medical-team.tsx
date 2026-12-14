import { clinicalLeads } from "@/features/landing/data/medical-team";
import { medicalServices } from "@/features/landing/data/services";

function getInitials(name: string) {
  return name
    .replace(/^Dr\.?\s+/, "")
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function getDepartmentName(departmentId: string) {
  return (
    medicalServices.find((service) => service.id === departmentId)?.name ?? ""
  );
}

export function MedicalTeam() {
  return (
    <section
      id="doctors"
      aria-labelledby="doctors-heading"
      className="section-padding bg-surface-secondary"
    >
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.16em] text-accent-text">
            Our Doctors
          </span>

          <h2
            id="doctors-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-heading md:text-4xl"
          >
            Meet the clinicians leading our departments.
          </h2>

          <p className="mt-5 text-base leading-8 text-muted">
            Each of our departments is led by a senior clinician who oversees
            the standard of care patients receive.
          </p>
        </div>

        <div className="mt-14 flex flex-wrap justify-center gap-6">
          {clinicalLeads.map((lead) => (
            <article
              key={lead.id}
              className="w-full rounded-xl border border-border bg-surface p-7 text-center transition-all duration-200 hover:-translate-y-1 hover:shadow-lg sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] xl:w-[calc(25%-1.125rem)]"
            >
              <div
                aria-hidden="true"
                className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-linear-to-br from-brand-navy to-brand-teal text-xl font-bold text-white"
              >
                {getInitials(lead.name)}
              </div>

              <h3 className="mt-5 text-lg font-bold text-heading">
                {lead.name}
              </h3>

              <p className="mt-1 text-sm font-semibold text-accent-text">
                {lead.role}
              </p>

              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-muted">
                {getDepartmentName(lead.departmentId)}
              </p>

              <p className="mt-4 text-sm leading-7 text-muted">
                {lead.summary}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}