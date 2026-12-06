import { graceCareValues } from "@/features/landing/data/values";

export function WhyGraceCare() {
  return (
    <section className="section-padding bg-white">
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div className="max-w-xl">
            <span className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-teal">
              The GraceCare Difference
            </span>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-brand-navy md:text-4xl">
              Care guided by the values that matter.
            </h2>

            <p className="mt-5 text-base leading-8 text-muted">
              Healthcare is about more than medical services. It is also about
              how people are treated, how decisions are made and how patients
              are supported throughout their care journey.
            </p>

            <p className="mt-4 text-base leading-8 text-muted">
              These principles describe the standards GraceCare aims to uphold
              as a proposed healthcare institution.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {graceCareValues.map((value) => (
              <article
                key={value.id}
                className="rounded-xl border border-border bg-surface p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="text-sm font-bold tracking-wider text-brand-teal">
                  {value.number}
                </span>

                <h3 className="mt-5 text-lg font-bold text-brand-navy">
                  {value.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}