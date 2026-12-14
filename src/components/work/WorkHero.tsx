import { MaskReveal } from "@/components/shared/MaskReveal";
import { Reveal } from "@/components/shared/Reveal";
import { Proof } from "./Proof";

// Full-bleed red opener: the headline on one side, a table of real screens on the other.
export function WorkHero({ count }: { count: number }) {
  return (
    <section className="relative isolate overflow-hidden border-b-2 border-[var(--color-border)] bg-[var(--color-brand)] text-white">
      <div aria-hidden className="absolute inset-0 -z-10 grid-bg opacity-20" />
      <div className="container-x grid items-center gap-14 py-14 md:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:py-24">
        <div className="flex flex-col gap-6">
          <Reveal priority>
            <span className="eyebrow text-white">The deployment log · {count} entries</span>
          </Reveal>
          <h1 className="font-display text-display font-bold leading-[1.12]">
            <MaskReveal priority delay={0.05}>Systems</MaskReveal>
            <MaskReveal priority delay={0.11}>shipped.</MaskReveal>
            <MaskReveal priority delay={0.17}>Numbers</MaskReveal>
            <MaskReveal priority delay={0.23}>moved.</MaskReveal>
          </h1>
          <Reveal priority delay={0.25}>
            <p className="max-w-md text-pretty text-lead text-white">
              Real screens from real systems, and the number each one was commissioned to move.
            </p>
          </Reveal>
        </div>

        <div className="relative mx-auto aspect-[5/4] w-full max-w-xl lg:max-w-none">
          <Proof
            shot={{ src: "/demos/swg-delivery.webp", alt: "Weekly delivery board on sample data" }}
            rotate={5} drift={14} priority sizes="(min-width: 1024px) 34vw, 70vw"
            className="absolute right-0 top-0 w-[68%]"
          />
          <Proof
            shot={{ src: "/demos/swg-erp.webp", alt: "Gas distributor operations dashboard on sample data" }}
            rotate={-4} drift={30} priority sizes="(min-width: 1024px) 38vw, 78vw"
            className="absolute bottom-0 left-0 w-[76%]"
          />
          <Proof
            shot={{ src: "/shots/figured-home-phone.webp", alt: "Figured Media home page on a phone", phone: true }}
            rotate={3} drift={50} priority sizes="(min-width: 1024px) 12vw, 26vw"
            className="absolute -bottom-4 right-[3%] w-[25%]"
          />
        </div>
      </div>
    </section>
  );
}
