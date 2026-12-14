import Link from "next/link";
import { BrandLogo } from "@/components/shared/brand-logo";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { SectionLink } from "@/components/navigation/section-link";
import { MobileMenu } from "@/components/navigation/mobile-menu";

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Our Doctors", href: "/#doctors" },
  { label: "Contact", href: "/#contact" },
] as const;

const desktopLinkClass =
  "text-sm font-medium text-muted transition-colors hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-text";

const mobileLinkClass =
  "rounded-lg px-4 py-3 text-sm font-medium text-muted transition-colors hover:bg-surface-secondary hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface/95 backdrop-blur-md">
      <div className="container flex h-20 items-center justify-between">
        <BrandLogo />

        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {navigationLinks.map((link) =>
            link.href === "/" ? (
              <Link key={link.label} href={link.href} className={desktopLinkClass}>
                {link.label}
              </Link>
            ) : (
              <SectionLink key={link.label} href={link.href} className={desktopLinkClass}>
                {link.label}
              </SectionLink>
            ),
          )}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-5 md:flex">
          <ThemeToggle />

          <Link
            href="/patient"
            className="text-sm font-semibold text-foreground transition-colors hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-text"
          >
            Patient Portal
          </Link>

          <SectionLink
            href="/#appointment"
            className="rounded-button bg-brand-teal px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#06676B] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text"
          >
            Request Appointment
          </SectionLink>
        </div>

                {/* Mobile navigation */}
        <MobileMenu>
          {navigationLinks.map((link) =>
            link.href === "/" ? (
              <Link key={link.label} href={link.href} className={mobileLinkClass}>
                {link.label}
              </Link>
            ) : (
              <SectionLink key={link.label} href={link.href} className={mobileLinkClass}>
                {link.label}
              </SectionLink>
            ),
          )}

          <div className="my-2 border-t border-border" />

          {/* Mobile theme selector */}
          <div className="px-4 py-2">
            <ThemeToggle />
          </div>

          <Link
            href="/patient"
            className="rounded-lg px-4 py-3 text-sm font-semibold text-foreground hover:bg-surface-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text"
          >
            Patient Portal
          </Link>

          <SectionLink
            href="/#appointment"
            className="mt-2 rounded-button bg-brand-teal px-4 py-3 text-center text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#06676B] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text"
          >
            Request Appointment
          </SectionLink>
        </MobileMenu>
      </div>
    </header>
  );
}