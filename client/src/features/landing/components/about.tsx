
const values = [
  {
    number: "01",
    title: "Patient-centred care",
    description:
      "We place the needs, dignity and wellbeing of patients at the centre of every care decision.",
  },
  {
    number: "02",
    title: "Professionalism",
    description:
      "We value responsibility, integrity and professional standards in every aspect of healthcare delivery.",
  },
  {
    number: "03",
    title: "Compassion",
    description:
      "We believe every patient deserves to be treated with kindness, respect and understanding.",
  },
];

export function About() {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Introduction */}
          <div>
            <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-[0.16em] text-brand-teal">
              About GraceCare
            </span>

            <h2 className="max-w-xl text-3xl font-bold leading-tight tracking-tight text-brand-navy md:text-4xl">
              Healthcare built around people, not just treatment.
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-muted">
              GraceCare Specialist Hospital is a proposed multi-specialty
              healthcare institution focused on accessible, compassionate
              and patient-centred care. Our vision is to create an environment
              where patients feel respected, informed and supported throughout
              their healthcare journey.
            </p>

            <p className="mt-4 max-w-xl text-base leading-8 text-muted">
              Through a multidisciplinary approach, we aim to bring different
              areas of medical care together while maintaining a strong
              commitment to professionalism, dignity and continuous improvement.
            </p>
          </div>

          {/* Mission and Vision */}
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-2xl bg-brand-navy p-7 text-white">
              <span className="text-sm font-semibold uppercase tracking-wider text-teal-200">
                Our Mission
              </span>

              <p className="mt-5 text-lg font-medium leading-8">
                To provide patient-centred healthcare through compassionate
                service, professional practice and a commitment to quality.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-surface-secondary p-7">
              <span className="text-sm font-semibold uppercase tracking-wider text-brand-teal">
                Our Vision
              </span>

              <p className="mt-5 text-lg font-medium leading-8 text-brand-navy">
                To build a trusted healthcare environment where every patient
                receives respectful, coordinated and responsible care.
              </p>
            </div>
          </div>
        </div>

        {/* Core values */}
        <div className="mt-20">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-teal">
              What guides us
            </span>

            <h3 className="mt-3 text-2xl font-bold tracking-tight text-brand-navy md:text-3xl">
              The values behind every patient interaction.
            </h3>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {values.map((value) => (
              <article
                key={value.number}
                className="rounded-xl border border-border bg-white p-7 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="text-sm font-bold text-brand-teal">
                  {value.number}
                </span>

                <h4 className="mt-5 text-lg font-bold text-brand-navy">
                  {value.title}
                </h4>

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
