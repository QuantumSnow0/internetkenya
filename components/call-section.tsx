import {
  callSectionContent,
  callSectionHours,
} from "@/lib/call-section";
import { siteConfig } from "@/lib/site";

export function CallSection() {
  const phoneHref = `tel:${siteConfig.phone.replace(/\s/g, "")}`;

  return (
    <section className="bg-background px-4 py-10 font-hero lg:hidden">
      <div className="mx-auto flex max-w-md flex-col items-center px-6 text-center">
        <h2 className="text-[1.75rem] leading-tight font-bold tracking-tight text-foreground">
          {callSectionContent.titleLine1}
          <br />
          {callSectionContent.titleLine2}
        </h2>
        <p className="mt-4 max-w-sm text-[1.0625rem] leading-relaxed text-foreground/80">
          {callSectionContent.description}
        </p>

        <a
          href={phoneHref}
          className="mt-6 flex w-full max-w-sm items-center justify-center rounded-xl bg-primary px-4 py-4 text-base font-semibold text-white transition-opacity hover:opacity-90"
        >
          {callSectionContent.callNowPrefix} {siteConfig.phone}
        </a>

        <dl className="mt-8 w-full max-w-sm space-y-3.5 text-[0.9375rem] text-foreground">
          {callSectionHours.map((row) => (
            <div
              key={row.id}
              className="flex items-baseline justify-between gap-4"
            >
              <dt className="shrink-0 font-semibold">{row.label}</dt>
              <dd className="text-right font-normal text-foreground/75">
                {row.hours}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
