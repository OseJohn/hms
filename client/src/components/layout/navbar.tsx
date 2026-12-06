
import Link from "next/link";
import { BrandLogo } from "@/components/shared/brand-logo";

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Our Doctors", href: "/#doctors" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur-md">
      <div className="container flex h-20 items-center justify-between">
        <BrandLogo />

        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {navigationLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-muted transition-colors hover:text-brand-teal"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-6 md:flex">
          <Link
            href="/patient"
            className="text-sm font-semibold text-brand-navy transition-colors hover:text-brand-teal"
          >
            Patient Portal
          </Link>

          <Link
            href="/#appointment"
            className="rounded-button bg-brand-teal px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#06676B] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal"
          >
            Request Appointment
          </Link>
        </div>

        {/* Mobile navigation */}
        <details className="group relative md:hidden">
          <summary
            aria-label="Toggle navigation menu"
            className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-lg border border-border text-brand-navy marker:hidden"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-6 w-6 group-open:hidden"
              aria-hidden="true"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>

            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="hidden h-6 w-6 group-open:block"
              aria-hidden="true"
            >
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </summary>

          <nav
            aria-label="Mobile navigation"
            className="absolute right-0 top-14 flex w-72 flex-col gap-1 rounded-xl border border-border bg-white p-4 shadow-xl"
          >
            {navigationLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="rounded-lg px-4 py-3 text-sm font-medium text-muted transition-colors hover:bg-surface-secondary hover:text-brand-teal"
              >
                {link.label}
              </Link>
            ))}

            <div className="my-2 border-t border-border" />

            <Link
              href="/patient"
              className="rounded-lg px-4 py-3 text-sm font-semibold text-brand-navy hover:bg-surface-secondary"
            >
              Patient Portal
            </Link>

            <Link
              href="/#appointment"
              className="mt-2 rounded-button bg-brand-teal px-4 py-3 text-center text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#06676B] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal"
            >
              Request Appointment
            </Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
