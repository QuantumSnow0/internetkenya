import Image from "next/image";
import {
  howItWorksContent,
  howItWorksSteps,
} from "@/lib/how-it-works";

function ArrowDownIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-6 w-4 text-muted"
      fill="none"
      viewBox="0 0 16 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8 3v14M3 12l5 5 5-5"
      />
    </svg>
  );
}

export function WhyChooseSection() {
  return (
    <section className="bg-surface px-4 py-10 font-hero lg:hidden">
      <div className="mx-auto flex max-w-md flex-col items-center text-center">
        <h2 className="font-hero text-2xl leading-tight font-bold text-foreground">
          {howItWorksContent.titleLine1}
          <br />
          {howItWorksContent.titleLine2}
        </h2>
        <p className="mt-3 max-w-sm text-base font-normal leading-relaxed text-muted">
          {howItWorksContent.description}
        </p>

        <ol className="mt-8 flex w-full max-w-[17.5rem] flex-col items-center gap-2">
          {howItWorksSteps.map((step, index) => (
            <li key={step.id} className="flex w-full flex-col items-center">
              <div className="flex w-full items-center gap-3 rounded-xl bg-background px-3 py-3.5 shadow-[0_2px_10px_rgba(0,0,0,0.06)] ring-1 ring-foreground/5">
                <div className="flex size-14 shrink-0 items-center justify-center">
                  <Image
                    src={step.icon}
                    alt={step.title}
                    width={65}
                    height={48}
                    className="max-h-10 max-w-14 object-contain"
                  />
                </div>
                <p className="text-left text-sm leading-snug font-bold text-foreground">
                  {step.title}
                </p>
              </div>
              {index < howItWorksSteps.length - 1 ? (
                <div className="py-2">
                  <ArrowDownIcon />
                </div>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
