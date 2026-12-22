import { Link } from "react-router";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Button } from "~/components/ui/button";
import { BrowserFrame } from "~/components/BrowserFrame";
import { CTA, STATS } from "~/constants";
import { useAutoCycle } from "~/lib/use-auto-cycle";
import { cn } from "~/lib/utils";

const STAGES = [
  {
    title: "Discover",
    line: `Find the right creators in ${STATS.CREATORS} profiles`,
    image: "/platform/discovery.png",
    alt: "Cre8r creator discovery: AI search with audience filters",
    accent: "bg-violet-400",
  },
  {
    title: "Activate",
    line: "Outreach, briefs and onboarding at any scale",
    image: "/platform/creator_insights.png",
    alt: "A creator profile with audience age, gender and city",
    accent: "bg-emerald-400",
  },
  {
    title: "Monitor",
    line: "Every post tracked live, every draft checked first",
    image: "/platform/campaign_insights.png",
    alt: "A live campaign dashboard with views, reach and engagement",
    accent: "bg-amber-400",
  },
  {
    title: "Optimise",
    line: "See what works and move budget to it",
    image: "/platform/creators.png",
    alt: "Creator-level results compared side by side",
    accent: "bg-rose-400",
  },
];

/**
 * The platform in four tabs. Each tab swaps the screenshot; the tabs advance
 * on their own (see useAutoCycle) until the visitor picks one.
 */
const Technology = () => {
  const { ref, index, select, cycling, interval, pauseProps } =
    useAutoCycle<HTMLDivElement>(STAGES.length, 4500);
  const active = STAGES[index];

  return (
    <section className="w-full bg-primary px-4 py-16 text-primary-foreground md:py-24">
      <div className="container mx-auto flex max-w-6xl flex-col gap-10 md:gap-14">
        <div className="flex flex-col items-center gap-5 text-center">
          <p className="flex w-min items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-neutral-500/20 bg-neutral-800 p-1.5 pr-3 text-[12px] shadow">
            <span className="rounded-md border border-neutral-500/20 bg-linear-to-br from-purple-400 via-background to-orange-400 px-2 py-0.5 text-[11px] font-normal text-primary shadow">
              AI
            </span>
            <span className="font-normal tracking-wide text-primary-foreground/70">
              Our own platform
            </span>
          </p>
          <h2 className="h2 max-w-3xl text-balance">
            Every campaign runs on our platform
          </h2>
        </div>

        <div
          ref={ref}
          {...pauseProps}
          className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10"
        >
          <div
            role="tablist"
            aria-label="Platform stages"
            className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:col-span-4"
          >
            {STAGES.map((stage, i) => {
              const selected = i === index;
              return (
                <button
                  key={stage.title}
                  type="button"
                  role="tab"
                  id={`tech-tab-${i}`}
                  aria-selected={selected}
                  aria-controls="tech-panel"
                  onClick={() => select(i)}
                  className={cn(
                    "relative shrink-0 overflow-hidden rounded-xl border text-left transition-colors",
                    "px-4 py-2.5 lg:px-5 lg:py-4",
                    selected
                      ? "border-primary-foreground/20 bg-primary-foreground/10"
                      : "border-transparent hover:bg-primary-foreground/5",
                  )}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={cn(
                        "inline-flex size-2.5 rotate-45 rounded-xs transition-opacity",
                        stage.accent,
                        !selected && "opacity-40",
                      )}
                    />
                    <span
                      className={cn(
                        "text-sm font-medium lg:text-base",
                        !selected && "text-primary-foreground/60",
                      )}
                    >
                      {stage.title}
                    </span>
                    <span className="ml-auto hidden text-xs tabular-nums text-primary-foreground/30 lg:inline">
                      0{i + 1}
                    </span>
                  </span>
                  {selected && (
                    <motion.span
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="mt-1.5 hidden pl-5.5 text-sm text-primary-foreground/60 lg:block"
                    >
                      {stage.line}
                    </motion.span>
                  )}
                  {selected && cycling && (
                    <motion.span
                      key={`${index}-progress`}
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 h-0.5 w-full origin-left bg-primary-foreground/50"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: interval / 1000, ease: "linear" }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div
            id="tech-panel"
            role="tabpanel"
            aria-labelledby={`tech-tab-${index}`}
            className="lg:col-span-8"
          >
            <BrowserFrame dark>
              <div className="relative aspect-16/10">
                {STAGES.map((stage, i) => (
                  <img
                    key={stage.image}
                    src={stage.image}
                    alt={i === index ? stage.alt : ""}
                    aria-hidden={i !== index}
                    width={2880}
                    height={1800}
                    loading="lazy"
                    decoding="async"
                    className={cn(
                      "absolute inset-0 h-full w-full object-cover object-top transition-all duration-500",
                      i === index ? "scale-100 opacity-100" : "scale-[1.02] opacity-0",
                    )}
                  />
                ))}
              </div>
            </BrowserFrame>
            <p className="mt-4 text-center text-sm text-primary-foreground/60 lg:hidden">
              {active.line}
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            size="lg"
            className="h-11 bg-white px-5 font-normal text-neutral-900 hover:bg-neutral-100"
            asChild
          >
            <Link to="/platform">
              Explore the platform
              <ArrowRight className="ml-1 size-4" />
            </Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="h-11 border-primary-foreground/20 bg-transparent px-5 font-normal text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
            asChild
          >
            <a href={CTA.BRAND.href} target="_blank" rel="noopener noreferrer">
              {CTA.BRAND.label}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Technology;
