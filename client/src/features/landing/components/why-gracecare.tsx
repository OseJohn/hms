import { graceCareReasons } from "@/features/landing/data/reasons";

export function WhyGraceCare() {
  return (
    <section
      aria-labelledby="why-gracecare-heading"
      className="section-padding bg-surface"
    >
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div className="max-w-xl">
            <span className="text-sm font-semibold uppercase tracking-[0.16em] text-accent-text">
              Why Choose GraceCare
            </span>

            <h2
              id="why-gracecare-heading"
              className="mt-3 text-3xl font-bold leading-tight tracking-tight text-heading md:text-4xl"
            >
              What you can expect from GraceCare.
            </h2>

            <p className="mt-5 text-base leading-8 text-muted">
              Good healthcare is about more than treatment. It is also about
              how clearly things are explained, how you are treated and whether
              the people caring for you work together.
            </p>

            <p className="mt-4 text-base leading-8 text-muted">
              We built GraceCare around those things. Here is what you can
              expect when you come to us.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {graceCareReasons.map((reason) => (
              <article
                key={reason.id}
                className="rounded-xl border border-border bg-surface p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
              >
                <span
                  aria-hidden="true"
                  className="block h-1 w-10 rounded-full bg-brand-teal"
                />

                <h3 className="mt-5 text-lg font-bold text-heading">
                  {reason.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted">
                  {reason.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}