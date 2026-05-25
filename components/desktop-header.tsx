import Link from "next/link";
import { ChevronDown } from "@/components/chevron-down";
import { PhoneIcon } from "@/components/phone-icon";
import { siteConfig } from "@/lib/site";

function DesktopTrustBar() {
  return (
    <div className="bg-background py-3.5 text-center text-sm text-foreground">
      <p className="mx-auto max-w-5xl px-6 leading-relaxed">
        <span className="font-medium">Why you can trust {siteConfig.name}</span>{" "}
        <span className="text-foreground/80">
          We compare current internet plans to help you make the best decision for
          your needs and location.
        </span>{" "}
        <a href="#" className="font-medium underline hover:text-primary">
          How we review providers
        </a>
        <span className="text-foreground/50"> | </span>
        <a href="#" className="font-medium underline hover:text-primary">
          How we make money
        </a>
      </p>
    </div>
  );
}

export function DesktopHeader() {
  return (
    <div className="sticky top-0 z-50">
      <DesktopTrustBar />
      <header className="border-b border-foreground/10 bg-surface">
        <div className="mx-auto flex min-h-[4.5rem] max-w-7xl items-center justify-between gap-8 px-6 py-3">
          <Link href="/" className="flex shrink-0 items-center gap-2.5 py-1">
            <span className="flex size-9 items-center justify-center rounded-full bg-primary font-title text-sm font-bold text-white">
              IK
            </span>
            <span className="font-title text-xl font-bold tracking-tight text-foreground">
              {siteConfig.name}
            </span>
          </Link>

          <nav className="flex items-center gap-12">
            {siteConfig.nav.map((item) => (
              <button
                key={item}
                type="button"
                className="flex items-center gap-1.5 py-1.5 font-nav text-base font-bold text-foreground transition-colors hover:text-primary"
              >
                {item}
                <ChevronDown className="size-4 text-foreground/50" />
              </button>
            ))}
          </nav>

          <a
            href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
            className="flex shrink-0 items-center gap-2 py-1.5 text-primary transition-opacity hover:opacity-80"
          >
            <PhoneIcon className="size-5" />
            <span className="text-base font-bold tracking-tight">
              {siteConfig.phone}
            </span>
          </a>
        </div>
      </header>
    </div>
  );
}
