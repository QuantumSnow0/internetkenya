import Image from "next/image";
import {
  findProvidersContent,
  searchRegions,
} from "@/lib/find-providers";
import { providers } from "@/lib/providers";

function LocationIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-5 shrink-0 text-primary"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
      />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-4"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2.5}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute top-1/2 right-3.5 size-5 -translate-y-1/2 text-primary"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  );
}

function TrustedProviderCard({ name, logo }: { name: string; logo: string }) {
  return (
    <div className="flex h-20 min-w-[9.5rem] items-center justify-center rounded-lg bg-surface px-5 py-3 shadow-[0_4px_14px_rgba(0,0,0,0.12)] ring-1 ring-foreground/5">
      <Image
        src={logo}
        alt={name}
        width={140}
        height={56}
        className="max-h-12 max-w-[7.5rem] object-contain"
      />
    </div>
  );
}

function TrustedProvidersGrid() {
  const rows: (typeof providers)[] = [];
  for (let i = 0; i < providers.length; i += 2) {
    rows.push(providers.slice(i, i + 2));
  }

  return (
    <div className="mt-10 w-full px-8">
      <h3 className="font-hero text-center text-[1.75rem] leading-tight font-bold tracking-tight text-foreground">
        {findProvidersContent.trustedTitleLine1}
        <br />
        {findProvidersContent.trustedTitleLine2}
        <br />
        {findProvidersContent.trustedTitleLine3}
      </h3>
      <div className="mx-auto mt-8 flex max-w-[22rem] flex-col items-center gap-4">
        {rows.map((row) => (
          <div
            key={row.map((provider) => provider.id).join("-")}
            className={`flex justify-center gap-3 ${row.length === 1 ? "w-full" : ""}`}
          >
            {row.map((provider) => (
              <TrustedProviderCard
                key={provider.id}
                name={provider.name}
                logo={provider.logo}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function FindProvidersSection() {
  return (
    <section className="bg-find-section px-4 py-10 font-hero lg:hidden">
      <div className="mx-auto flex max-w-md flex-col items-center">
        <h2 className="px-6 text-center text-[1.75rem] leading-tight font-bold tracking-tight text-foreground">
          {findProvidersContent.titleLine1}
          <br />
          {findProvidersContent.titleLine2}
          <br />
          {findProvidersContent.titleLine3}
        </h2>

        <div className="mt-6 w-full px-8">
          <form className="mx-auto w-full max-w-[16.5rem]">
          <label htmlFor="find-location" className="sr-only">
            Location
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2">
              <LocationIcon />
            </span>
            <input
              id="find-location"
              name="location"
              type="text"
              placeholder={findProvidersContent.locationPlaceholder}
              className="w-full rounded-xl border border-foreground/15 bg-surface py-3.5 pr-4 pl-11 text-base text-foreground placeholder:text-foreground/40 focus:border-primary/40 focus:ring-2 focus:ring-primary/20 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3.5 text-base font-semibold text-white transition-opacity hover:opacity-90"
          >
            {findProvidersContent.showResults}
            <ArrowIcon />
          </button>

          <div className="my-5 flex items-center gap-3">
            <span className="h-px flex-1 bg-foreground/15" />
            <span className="text-sm font-medium text-muted">
              {findProvidersContent.or}
            </span>
            <span className="h-px flex-1 bg-foreground/15" />
          </div>

          <label htmlFor="find-region" className="sr-only">
            County
          </label>
          <div className="relative">
            <select
              id="find-region"
              name="region"
              defaultValue=""
              className="w-full appearance-none rounded-xl border border-foreground/15 bg-surface py-3.5 pr-11 pl-4 text-base text-foreground focus:border-primary/40 focus:ring-2 focus:ring-primary/20 focus:outline-none"
            >
              <option value="" disabled>
                {findProvidersContent.regionPlaceholder}
              </option>
              {searchRegions.map((region) => (
                <option key={region} value={region}>
                  {region}
                </option>
              ))}
            </select>
            <ChevronDownIcon />
          </div>
          </form>
        </div>

        <Image
          src={findProvidersContent.mapImage}
          alt={findProvidersContent.mapAlt}
          width={400}
          height={320}
          className="mt-8 w-full max-w-sm object-contain"
        />

        <TrustedProvidersGrid />
      </div>
    </section>
  );
}
