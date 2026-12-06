
import Link from "next/link";
import { BrandLogo } from "@/components/shared/brand-logo";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/#about" },
  { label: "Our Services", href: "/#services" },
  { label: "Our Doctors", href: "/#doctors" },
  { label: "Contact", href: "/#contact" },
];

const departments = [
  "General Medicine",
  "Obstetrics & Gynaecology",
  "Paediatrics",
  "Surgery",
  "Laboratory Services",
  "Radiology & Imaging",
  "Emergency Care",
];

export function Footer() {
  return (
    <footer className="bg-brand-navy text-white">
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
          <div>
            <h2 className="text-base font-semibold">Quick Links</h2>

            <ul className="mt-6 space-y-4">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Departments */}
          <div>
            <h2 className="text-base font-semibold">Our Departments</h2>

            <ul className="mt-6 space-y-4">
              {departments.map((department) => (
                <li
                  key={department}
                  className="text-sm text-white/70"
                >
                  {department}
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
                Contact information will be published when officially
                established.
              </p>

              <Link
                href="/patient"
                className="inline-block font-medium text-white underline underline-offset-4 hover:text-brand-highlight"
              >
                Patient Portal
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="mt-14 border-t border-white/15 pt-6">
          <p className="text-center text-xs text-white/60">
            © 2026 GraceCare Specialist Hospital.
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
