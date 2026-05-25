import { PhoneIcon } from "@/components/phone-icon";
import { ThemePickerMenu } from "@/components/theme-picker-menu";
import { siteConfig } from "@/lib/site";

function MenuIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-6 group-open:hidden"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      aria-hidden="true"
      className="hidden size-6 group-open:block"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function MobileNavBar() {
  const phoneHref = `tel:${siteConfig.phone.replace(/\s/g, "")}`;

  return (
    <header className="sticky top-0 z-50 border-b border-foreground/10 bg-surface shadow-[0_2px_12px_rgba(0,0,0,0.08)] lg:hidden">
      <div className="flex min-h-[3.75rem] items-center gap-2 px-4 py-3">
        <details id="mobile-nav-menu" className="group relative shrink-0">
          <summary
            aria-label="Open menu"
            className="flex size-10 cursor-pointer list-none items-center justify-center rounded-md text-foreground transition-colors hover:bg-foreground/5 [&::-webkit-details-marker]:hidden"
          >
            <MenuIcon />
            <CloseIcon />
          </summary>

          <nav
            aria-label="Theme picker"
            className="fixed inset-x-0 top-[3.75rem] z-[100] max-h-[min(70dvh,28rem)] overflow-y-auto border-b border-foreground/10 bg-surface px-4 py-5 shadow-lg"
          >
            <ThemePickerMenu />
          </nav>
        </details>

        <p className="min-w-0 flex-1 truncate py-1 text-center font-title text-base font-bold tracking-tight">
          {siteConfig.name}
        </p>

        <a
          href={phoneHref}
          aria-label="Call us"
          className="flex size-10 shrink-0 items-center justify-center rounded-md text-primary transition-colors hover:bg-foreground/5"
        >
          <PhoneIcon />
        </a>
      </div>
    </header>
  );
}
