import Image from "next/image";
import { providers } from "@/lib/providers";

export function ProviderLogos() {
  return (
    <section className="px-4 pb-6 lg:hidden" aria-label="Internet providers">
      <ul className="flex justify-center gap-4 py-2">
        {providers.map((provider) => (
          <li key={provider.id} className="shrink-0">
            <div className="flex size-20 -skew-x-6 items-center justify-center rounded-lg bg-surface p-3 shadow-[0_4px_14px_rgba(0,0,0,0.12)] ring-1 ring-foreground/5">
              <div className="skew-x-6">
                <Image
                  src={provider.logo}
                  alt={provider.name}
                  width={64}
                  height={64}
                  className="size-12 object-contain"
                />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
