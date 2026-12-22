import { Button } from "~/components/ui/button";
import { CTA, ELIGIBILITY, STATS } from "~/constants";
import { HOW_IT_WORKS_SECTIONS } from "../sections";

const Hero = () => {
  return (
    <section className="relative mx-auto flex w-full flex-col items-center overflow-hidden px-4 pt-28 pb-12 md:pt-40 md:pb-20">
      {/* Same wash as the homepage and /platform heroes, drawn wider than the
          section so only the colour shows behind the copy. */}
      <img
        src="/header_bg.png"
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        decoding="async"
        className="pointer-events-none absolute top-0 left-0 z-0 w-[135%] max-w-none hue-rotate-180"
      />
      <div className="z-10 flex flex-col items-center justify-center gap-4">
        <p className="eyebrow text-center">How it works</p>
        <h1 className="h1 max-w-4xl text-center font-semibold leading-[1.15] text-balance">
          How we run your creator campaign, end to end
        </h1>
        <p className="body-lg max-w-2xl text-center text-pretty">
          The playbook behind {STATS.CAMPAIGNS} campaigns.
        </p>

        <nav aria-label="On this page" className="mt-6">
          <ul className="flex flex-wrap items-center justify-center gap-2">
            {HOW_IT_WORKS_SECTIONS.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="inline-flex h-9 items-center rounded-full border border-border/15 bg-white/70 px-4 text-sm text-muted-foreground shadow-sm backdrop-blur-sm transition-colors hover:bg-white hover:text-foreground"
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-6 flex flex-col items-center gap-2">
          <Button className="h-12 px-6 font-normal" size="lg" asChild>
            <a href={CTA.BRAND.href} target="_blank" rel="noopener noreferrer">
              {CTA.BRAND.label}
            </a>
          </Button>
          <p className="mt-2 text-center text-xs font-medium text-muted-foreground">
            Campaigns live in {ELIGIBILITY.CAMPAIGN_TIMELINE} · No subscription
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
