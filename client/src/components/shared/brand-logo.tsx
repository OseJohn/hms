
import Link from "next/link";

type BrandLogoProps = {
  light?: boolean;
};

export function BrandLogo({ light = false }: BrandLogoProps) {
  return (
    <Link
      href="/"
      aria-label="GraceCare Specialist Hospital home"
      className={`inline-flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 ${
        light ? "focus-visible:outline-white" : "focus-visible:outline-accent-text"
      }`}
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-teal text-white">
        <svg
          viewBox="0 0 40 40"
          fill="none"
          className="h-7 w-7"
          aria-hidden="true"
        >
          <path
            d="M17 7h6v10h10v6H23v10h-6V23H7v-6h10V7Z"
            fill="currentColor"
          />
        </svg>
      </span>

      <span className="flex flex-col">
        <span
          className={`text-lg font-bold leading-tight tracking-tight ${
            light ? "text-white" : "text-foreground"
          }`}
        >
          GraceCare
        </span>

        <span
          className={`text-[11px] font-medium uppercase tracking-[0.16em] ${
            light ? "text-white/75" : "text-muted"
          }`}
        >
          Specialist Hospital
        </span>
      </span>
    </Link>
  );
}
