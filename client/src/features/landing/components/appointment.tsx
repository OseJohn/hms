import { medicalServices } from "@/features/landing/data/services";

const contactMethods = [
  { id: "phone-call", label: "Phone call" },
  { id: "sms", label: "SMS" },
  { id: "whatsapp", label: "WhatsApp" },
  { id: "email", label: "Email" },
];

const steps = [
  {
    title: "Send your enquiry",
    description: "Tell us how to reach you and which service you are interested in.",
  },
  {
    title: "Our team contacts you",
    description: "A member of staff gets in touch by your preferred contact method.",
  },
  {
    title: "We arrange your appointment",
    description: "Together, we agree a suitable date and time for your visit.",
  },
];

const fieldClass =
  "mt-2 w-full rounded-control border border-border bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text";

const labelClass = "block text-sm font-semibold text-heading";

const optionalClass = "font-normal text-muted";

export function Appointment() {
  return (
    <section
      id="appointment"
      aria-labelledby="appointment-heading"
      className="section-padding bg-surface"
    >
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          {/* Introduction and process */}
          <div className="max-w-xl">
            <span className="text-sm font-semibold uppercase tracking-[0.16em] text-accent-text">
              Request an Appointment
            </span>

            <h2
              id="appointment-heading"
              className="mt-3 text-3xl font-bold leading-tight tracking-tight text-heading md:text-4xl"
            >
              Tell us how to reach you. We will do the rest.
            </h2>

            <p className="mt-5 text-base leading-8 text-muted">
              Send us a short enquiry and our team will contact you to arrange a
              convenient appointment.
            </p>

            <ol className="mt-10 space-y-6">
              {steps.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-teal text-sm font-bold text-white"
                  >
                    {index + 1}
                  </span>

                  <div>
                    <p className="font-semibold text-heading">{step.title}</p>
                    <p className="mt-1 text-sm leading-7 text-muted">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Enquiry form */}
          <form className="rounded-panel border border-border bg-surface-secondary p-6 sm:p-8">
            <p className="text-sm text-muted">
              All fields are required unless marked optional.
            </p>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="enquiry-name" className={labelClass}>
                  Full name
                </label>
                <input
                  id="enquiry-name"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  required
                  className={fieldClass}
                />
              </div>

              <div>
                <label htmlFor="enquiry-phone" className={labelClass}>
                  Phone number
                </label>
                <input
                  id="enquiry-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  required
                  className={fieldClass}
                />
              </div>

              <div>
                <label htmlFor="enquiry-email" className={labelClass}>
                  Email <span className={optionalClass}>(optional)</span>
                </label>
                <input
                  id="enquiry-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  className={fieldClass}
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="enquiry-service" className={labelClass}>
                  Service of interest
                </label>
                <select
                  id="enquiry-service"
                  name="service"
                  required
                  defaultValue=""
                  className={fieldClass}
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  {medicalServices.map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.name}
                    </option>
                  ))}
                  <option value="not-sure">Not sure / general enquiry</option>
                </select>
              </div>

              <fieldset className="sm:col-span-2">
                <legend className={labelClass}>Preferred contact method</legend>

                <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {contactMethods.map((method) => (
                    <label
                      key={method.id}
                      className="flex cursor-pointer items-center gap-2 rounded-control border border-border bg-surface px-3 py-3 text-sm text-foreground has-checked:border-accent-text"
                    >
                      <input
                        type="radio"
                        name="contactMethod"
                        value={method.id}
                        required
                        className="accent-brand-teal"
                      />
                      {method.label}
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="sm:col-span-2">
                <label htmlFor="enquiry-message" className={labelClass}>
                  Message <span className={optionalClass}>(optional)</span>
                </label>
                <p id="enquiry-message-hint" className="mt-1 text-xs text-muted">
                  For example, a preferred day or time. Please do not include
                  symptoms or other medical details.
                </p>
                <textarea
                  id="enquiry-message"
                  name="message"
                  rows={4}
                  aria-describedby="enquiry-message-hint"
                  className={fieldClass}
                />
              </div>

              <div className="sm:col-span-2">
                <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-foreground">
                  <input
                    type="checkbox"
                    name="privacyConsent"
                    required
                    className="mt-1 h-4 w-4 shrink-0 accent-brand-teal"
                  />
                  I agree that GraceCare may use these details to contact me
                  about this enquiry.
                </label>
              </div>
            </div>

            <div className="mt-8 border-t border-border pt-6">
              <button
                type="submit"
                disabled
                aria-describedby="enquiry-status"
                className="inline-flex w-full items-center justify-center rounded-button bg-brand-teal px-7 py-4 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                Send Enquiry
              </button>

              <p id="enquiry-status" className="mt-3 text-sm text-muted">
                Online appointment enquiries will open soon.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}