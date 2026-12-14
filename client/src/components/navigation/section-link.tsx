"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";

type SectionLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  href: `/#${string}`;
};

/**
 * Link to a section of the home page.
 *
 * Next.js <Link> does not scroll when the address bar already ends in the
 * same #section (for example, after clicking the same link twice). This
 * component scrolls to the section itself in that one case and leaves every
 * other case to <Link>.
 */
export function SectionLink({ href, onClick, ...props }: SectionLinkProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);

    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const hash = href.slice(1);
    const isSameSection =
      window.location.pathname === "/" && window.location.hash === hash;
    const target = document.getElementById(hash.slice(1));

    if (isSameSection && target) {
      event.preventDefault();
      target.scrollIntoView();
    }
  }

  return <Link href={href} onClick={handleClick} {...props} />;
}