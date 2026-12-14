"use client";

import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";

type MobileMenuProps = {
  children: ReactNode;
};

/**
 * Mobile navigation menu built on <details>.
 *
 * Closes when a link inside it is tapped, or when the user taps anywhere
 * outside it. Buttons inside (such as the theme toggle) keep it open.
 */
export function MobileMenu({ children }: MobileMenuProps) {
  const detailsRef = useRef<HTMLDetailsElement>(null);

  function handleMenuClick(event: MouseEvent<HTMLElement>) {
    const clickedLink = (event.target as HTMLElement).closest("a");

    if (clickedLink && detailsRef.current) {
      detailsRef.current.open = false;
    }
  }

  useEffect(() => {
    const details = detailsRef.current;

    if (!details) {
      return;
    }

    function handlePointerDown(event: PointerEvent) {
      if (details?.open && !details.contains(event.target as Node)) {
        details.open = false;
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, []);

  return (
    <details ref={detailsRef} className="group relative md:hidden">
      <summary
        aria-label="Toggle navigation menu"
        className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-lg border border-border text-foreground marker:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text"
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
        onClick={handleMenuClick}
        className="absolute right-0 top-14 flex w-[min(18rem,calc(100vw-2rem))] flex-col gap-1 rounded-xl border border-border bg-surface p-4 shadow-xl"
      >
        {children}
      </nav>
    </details>
  );
}