import Link from "next/link";
import { SectionLink } from "@/components/navigation/section-link";
import { BrandLogo } from "@/components/shared/brand-logo";
import { medicalServices } from "@/features/landing/data/services";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/#about" },
  { label: "Our Services", href: "/#services" },
  { label: "Our Doctors", href: "/#doctors" },
  { label: "Contact", href: "/#contact" },
] as const;

const footerLinkClass =
  "rounded-sm text-sm text-white/70 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-brand-navy text-white">
      <div className="container py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Hospital identity */}
          <div>
            <BrandLogo light />

            <p className="mt-6 max-w-xs text-sm leading-7 text-white/70">
              Quality Healthcare. Compassionate Care. A Healthier Tomorrow.
            </p>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer">
            <h2 className="text-base font-semibold">Quick Links</h2>

            <ul className="mt-6 space-y-4">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  {link.href === "/" ? (
                    <Link href={link.href} className={footerLinkClass}>
                      {link.label}
                    </Link>
                  ) : (
                    <SectionLink href={link.href} className={footerLinkClass}>
                      {link.label}
                    </SectionLink>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Departments */}
          <div>
            <h2 className="text-base font-semibold">Our Departments</h2>

            <ul className="mt-6 space-y-4">
              {medicalServices.map((service) => (
                <li key={service.id} className="text-sm text-white/70">
                  {service.name}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="text-base font-semibold">Contact Information</h2>

            <div className="mt-6 space-y-5 text-sm text-white/70">
              <p>
                <span className="mb-1 block font-medium text-white">
                  Location
                </span>
                Uromi, Edo State, Nigeria
              </p>

              <p>
                <span className="mb-1 block font-medium text-white">
                  Patient Support
                </span>
                Send us an{" "}
                <SectionLink
                  href="/#appointment"
                  className="rounded-sm text-white underline underline-offset-4 hover:decoration-brand-highlight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  appointment enquiry
                </SectionLink>{" "}
                and our team will contact you.
              </p>

              <Link
                href="/patient"
                className="inline-block rounded-sm font-medium text-white underline underline-offset-4 hover:decoration-brand-highlight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Patient Portal
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="mt-14 space-y-3 border-t border-white/15 pt-6 text-center">
          <p className="mx-auto max-w-3xl text-xs leading-6 text-white/70 sm:text-sm">
            GraceCare Specialist Hospital is a fictional hospital created for a
            software development project. It does not provide medical care. In
            an emergency, call{" "}
            <a
              href="tel:112"
              className="rounded-sm font-semibold text-white underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              112
            </a>{" "}
            or go to the nearest hospital.
          </p>

          <p className="text-xs text-white/60">
            © 2026 GraceCare Specialist Hospital. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}