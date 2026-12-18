
import { SectionLink } from "@/components/navigation/section-link";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background">
      <div className="container grid min-h-162.5 items-center gap-14 py-20 lg:grid-cols-2 lg:py-24">
        {/* Hero content */}
        <div className="relative z-10">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-brand-teal/20 bg-brand-teal/5 px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-brand-teal" />
            <span className="text-xs font-semibold uppercase tracking-wider text-accent-text">
              Compassion at the heart of care
            </span>
          </div>

          <h1 className="max-w-2xl text-4xl font-bold leading-[1.15] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Your Health Deserves
            <span className="block text-accent-text">
              Exceptional Care.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-muted sm:text-lg">
            At GraceCare Specialist Hospital, we are committed to
            compassionate, patient-centred healthcare that puts your
            wellbeing first.
          </p>

          {/* Actions */}
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <SectionLink
              href="/#appointment"
              className="inline-flex items-center justify-center rounded-button bg-brand-teal px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-brand-teal/20 transition-all hover:-translate-y-1 hover:bg-[#06676B] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-text"
            >
              Request an Appointment
              <span className="ml-3" aria-hidden="true">
                →
              </span>
            </SectionLink>

            <SectionLink
              href="/#services"
              className="inline-flex items-center justify-center rounded-button border border-border bg-surface px-7 py-4 text-sm font-semibold text-foreground transition-colors hover:border-brand-teal hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-text"
            >
              Explore Our Services
            </SectionLink>
          </div>

          {/* Trust information */}
          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-5 border-t border-border pt-7">
            <div>
              <p className="text-sm font-bold text-foreground">
                Patient-centred
              </p>
              <p className="mt-1 text-xs text-muted">
                Care that puts you first
              </p>
            </div>

            <div>
              <p className="text-sm font-bold text-foreground">
                Seven Departments
              </p>
              <p className="mt-1 text-xs text-muted">
                Multiple areas of care
              </p>
            </div>

            <div>
              <p className="text-sm font-bold text-foreground">
                Compassionate Care
              </p>
              <p className="mt-1 text-xs text-muted">
                A people-first approach
              </p>
            </div>
          </div>
        </div>

        {/* Hero visual */}
        <div className="relative mx-auto w-full max-w-xl">
          <div className="absolute -right-5 -top-5 h-40 w-40 rounded-full bg-brand-highlight/15 blur-3xl" />

          <div className="relative flex flex-col items-center overflow-hidden rounded-[28px] bg-linear-to-br from-brand-navy via-[#18566A] to-brand-teal px-6 pb-6 pt-10 shadow-2xl shadow-brand-navy/15 sm:aspect-4/4.5 sm:justify-center sm:p-8">
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-white/10" />
            <div className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full border border-white/10" />

            <div className="relative z-10 max-w-xs text-center">
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl border border-white/20 bg-white/10 backdrop-blur-md">
                <svg
                  viewBox="0 0 48 48"
                  fill="none"
                  className="h-14 w-14 text-white"
                  aria-hidden="true"
                >
                  <path
                    d="M20 6h8v14h14v8H28v14h-8V28H6v-8h14V6Z"
                    fill="currentColor"
                  />
                </svg>
              </div>

              <h2 className="mt-7 text-2xl font-bold text-white">
                Care You Can Trust
              </h2>

              <p className="mt-3 text-sm leading-7 text-white/75">
                Quality healthcare. Compassionate care. A healthier tomorrow.
              </p>
            </div>

            <div className="relative mt-8 w-full rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-lg sm:absolute sm:bottom-6 sm:left-6 sm:right-6 sm:mt-0 sm:w-auto">
              <p className="text-xs font-medium text-white/70">
                Our commitment
              </p>
              <p className="mt-1 text-sm font-semibold text-white">
                Your wellbeing comes first.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
