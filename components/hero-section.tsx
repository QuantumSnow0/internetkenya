const trustStats = [
  { value: "10M+", label: "People Helped" },
  { value: "30+", label: "Leading Brands" },
  { value: "20+", label: "Years of Experience" },
] as const;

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

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-5 shrink-0 text-primary"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2.5}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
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

export function HeroSection() {
  return (
    <section className="px-4 pt-6 pb-4 lg:hidden">
      <div className="mx-auto flex max-w-md flex-col items-center text-center">
        <h1 className="font-hero text-[1.75rem] leading-tight font-bold text-foreground">
          Shopping for
          <br />
          internet has
          <br />
          never been easier
        </h1>

        <p className="mt-4 max-w-sm text-base leading-relaxed text-muted">
          Search providers, compare plans and order service in just a few easy
          clicks.
        </p>

        <form className="mt-8 w-full rounded-2xl bg-search-panel p-4">
          <label htmlFor="location" className="sr-only">
            Location
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2">
              <LocationIcon />
            </span>
            <input
              id="location"
              name="location"
              type="text"
              placeholder="Enter location"
              className="w-full rounded-xl bg-search-input py-3.5 pr-4 pl-11 text-base text-foreground placeholder:text-foreground/40 focus:ring-2 focus:ring-primary/30 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-search-button py-3.5 text-base font-semibold text-search-button-text transition-opacity hover:opacity-90"
          >
            Show results
            <ArrowIcon />
          </button>
        </form>

        <ul className="mx-auto mt-8 flex w-fit flex-col gap-4">
          {trustStats.map(({ value, label }) => (
            <li key={label} className="flex items-center gap-3">
              <CheckIcon />
              <p className="text-base text-foreground">
                <span className="font-bold">{value}</span>{" "}
                <span className="text-foreground/70">{label}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
