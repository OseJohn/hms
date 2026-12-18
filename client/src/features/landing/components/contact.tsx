import { SectionLink } from "@/components/navigation/section-link";

const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=Uromi%2C+Edo+State%2C+Nigeria";

const linkClass =
  "rounded-sm font-semibold text-accent-text underline underline-offset-4 hover:text-heading focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-text";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-padding bg-surface-secondary"
    >
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.16em] text-accent-text">
            Contact &amp; Location
          </span>

          <h2
            id="contact-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-heading md:text-4xl"
          >
            We are here for you in Uromi.
          </h2>

          <p className="mt-5 text-base leading-8 text-muted">
            Whether you are planning a visit or have a question about our
            services, this is how to reach us.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {/* Location */}
          <article className="rounded-xl border border-border bg-surface p-7">
            <h3 className="text-lg font-bold text-heading">Location</h3>

            <p className="mt-3 text-sm leading-7 text-muted">
              Uromi, Edo State, Nigeria
            </p>

            <p className="mt-5 text-sm">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                Open in Google Maps
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          </article>

          {/* Enquiries */}
          <article className="rounded-xl border border-border bg-surface p-7">
            <h3 className="text-lg font-bold text-heading">
              Appointments &amp; enquiries
            </h3>

            <p className="mt-3 text-sm leading-7 text-muted">
              Send us an appointment enquiry and a member of our team will
              contact you by your preferred method.
            </p>

            <p className="mt-5 text-sm">
              <SectionLink href="/#appointment" className={linkClass}>
                Go to the enquiry form
              </SectionLink>
            </p>
          </article>

          {/* Emergency */}
          <article className="rounded-xl border border-white/10 bg-brand-navy p-7 text-white">
            <h3 className="text-lg font-bold">In an emergency</h3>

            <p className="mt-3 text-sm leading-7 text-white/80">
              Do not wait for a reply to an online enquiry. Call the national
              emergency number or go to the nearest hospital.
            </p>

            <p className="mt-5 text-sm">
              <a
                href="tel:112"
                className="rounded-sm text-2xl font-bold text-white underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Call 112
              </a>
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}