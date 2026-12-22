import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  FileText,
  Headset,
  LayoutDashboard,
  Palette,
  Play,
  Radio,
  Search,
  Send,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { Button } from "~/components/ui/button";
import { BrowserFrame } from "~/components/BrowserFrame";
import { CTA, ELIGIBILITY } from "~/constants";
import { DEMO_VIDEOS, type TabId } from "~/lib/demoVideos";
import { useIsMobile } from "~/lib/use-is-mobile";
import { cn } from "~/lib/utils";

const STEPS: {
  title: string;
  line: string;
  icon: typeof Search;
  demo: TabId;
}[] = [
  { title: "Discovery", line: "We shortlist creators by audience, city and language.", icon: Search, demo: "discovery" },
  { title: "Outreach", line: "We reach out, onboard and sign every creator.", icon: Send, demo: "outreach" },
  { title: "Briefing", line: "Creators get your brief, product and deadlines.", icon: FileText, demo: "campaignRequest" },
  { title: "Review", line: "AI checks every draft before it goes live.", icon: ShieldCheck, demo: "videoAnalyzer" },
  { title: "Live tracking", line: "Every post and link tracked in real time.", icon: Radio, demo: "linkTracking" },
  { title: "Reporting", line: "Results and sentiment on one dashboard.", icon: BarChart3, demo: "campaignCreation" },
];

const INCLUDED = [
  { label: "Creative team", icon: Palette },
  { label: "Dedicated servicing", icon: Headset },
  { label: "Budget planning", icon: Wallet },
  { label: "Live dashboards", icon: LayoutDashboard },
];

/**
 * The six steps as a player: pick a step on the rail and its platform demo
 * plays beside it. One <video> exists at a time, and none loads until the
 * section is near the viewport; on phones a tap starts it.
 */
const Workflow = () => {
  const [active, setActive] = useState(0);
  const [tapped, setTapped] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const nearView = useInView(ref, { once: true, margin: "200px" });
  const isMobile = useIsMobile();
  const step = STEPS[active];
  const StepIcon = step.icon;
  const showVideo = nearView && (!isMobile || tapped);

  const go = (i: number) => setActive((i + STEPS.length) % STEPS.length);

  return (
    <section id="process" className="w-full scroll-mt-24 py-12 md:py-24">
      <div className="container mx-auto flex max-w-6xl flex-col gap-10 px-4 md:gap-14 md:px-8">
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="eyebrow">The process</p>
          <h2 className="h2 max-w-3xl text-balance">Brief to final report in six steps</h2>
        </div>

        <div ref={ref} className="flex flex-col gap-8">
          {/* Step rail. The bar behind the dots fills up to the active step. */}
          <div className="relative -mx-4 overflow-x-auto px-4 pb-2 md:mx-0 md:overflow-visible md:px-0">
            <ol
              role="tablist"
              aria-label="Campaign steps"
              className="relative flex min-w-xl justify-between md:min-w-0"
            >
              <span aria-hidden="true" className="absolute top-5 right-10 left-10 h-0.5 rounded-full bg-border/15" />
              <motion.span
                aria-hidden="true"
                className="absolute top-5 right-10 left-10 h-0.5 origin-left rounded-full bg-foreground"
                initial={false}
                animate={{ scaleX: active / (STEPS.length - 1) }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              />
              {STEPS.map((s, i) => {
                const Icon = s.icon;
                const done = i <= active;
                return (
                  <li key={s.title} className="relative z-10 flex w-20 flex-col items-center">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={i === active}
                      aria-controls="process-panel"
                      onClick={() => go(i)}
                      className="group flex flex-col items-center gap-2"
                    >
                      <span
                        className={cn(
                          "inline-flex size-10 items-center justify-center rounded-full border transition-all duration-300",
                          done
                            ? "border-foreground bg-foreground text-background"
                            : "border-border/15 bg-white text-muted-foreground group-hover:text-foreground",
                          i === active && "ring-4 ring-foreground/10",
                        )}
                      >
                        <Icon className="size-4" strokeWidth={1.75} />
                      </span>
                      <span
                        className={cn(
                          "text-center text-xs font-medium transition-colors",
                          i === active ? "text-foreground" : "text-muted-foreground",
                        )}
                      >
                        {s.title}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          <div
            id="process-panel"
            role="tabpanel"
            className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-12"
          >
            <div className="flex flex-col gap-5 lg:col-span-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="flex flex-col gap-4"
                >
                  <span className="flex items-center gap-3">
                    <span className="inline-flex size-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                      <StepIcon className="size-5" strokeWidth={1.75} />
                    </span>
                    <span className="text-sm tabular-nums text-muted-foreground">
                      Step {active + 1} of {STEPS.length}
                    </span>
                  </span>
                  <h3 className="h3">{step.title}</h3>
                  <p className="body">{step.line}</p>
                </motion.div>
              </AnimatePresence>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Previous step"
                  onClick={() => go(active - 1)}
                >
                  <ArrowLeft className="size-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Next step"
                  onClick={() => go(active + 1)}
                >
                  <ArrowRight className="size-4" />
                </Button>
              </div>
            </div>

            <div className="lg:col-span-8">
              <BrowserFrame>
                <div className="relative aspect-16/10 bg-neutral-900">
                  {showVideo ? (
                    <video
                      key={step.demo}
                      src={DEMO_VIDEOS[step.demo].videoSrc}
                      title={`${step.title}: platform demo`}
                      className="absolute inset-0 h-full w-full object-contain"
                      autoPlay
                      loop
                      muted
                      playsInline
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setTapped(true)}
                      className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white"
                    >
                      <span className="inline-flex size-14 items-center justify-center rounded-full bg-white/15 backdrop-blur">
                        <Play className="ml-0.5 size-6" fill="currentColor" />
                      </span>
                      <span className="text-sm text-white/70">Watch the demo</span>
                    </button>
                  )}
                </div>
              </BrowserFrame>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6 rounded-2xl border border-border/10 bg-white p-6 shadow-sm md:p-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <p className="eyebrow">Included in every campaign</p>
            <p className="text-sm text-muted-foreground">
              Live in{" "}
              <span className="font-medium text-foreground">
                {ELIGIBILITY.CAMPAIGN_TIMELINE}
              </span>
            </p>
          </div>
          <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {INCLUDED.map(({ label, icon: Icon }) => (
              <li
                key={label}
                className="flex items-center gap-3 rounded-xl bg-neutral-50 px-4 py-3 text-sm font-medium"
              >
                <Icon className="size-4 shrink-0 text-emerald-600" strokeWidth={1.75} />
                {label}
              </li>
            ))}
          </ul>
          <Button className="h-11 w-full px-5 font-normal sm:w-fit" size="lg" asChild>
            <a href={CTA.BRAND.href} target="_blank" rel="noopener noreferrer">
              {CTA.BRAND.label}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Workflow;
