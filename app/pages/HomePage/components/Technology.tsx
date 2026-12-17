import { Link } from "react-router";
import { motion } from "motion/react";
import { ArrowRight, Check, ChevronRight } from "lucide-react";
import { Button } from "~/components/ui/button";
import { CTA, STATS } from "~/constants";

const STAGES = [
  {
    title: "Discover",
    accent: "bg-violet-400",
    description: `${STATS.CREATORS} creator profiles, audience insights, regional creator mapping and AI-powered search to find the right creators.`,
  },
  {
    title: "Activate",
    accent: "bg-emerald-400",
    description:
      "AI-powered outreach, onboarding and coordination, so a campaign scales from five creators to five hundred.",
  },
  {
    title: "Monitor",
    accent: "bg-amber-400",
    description:
      "AI-led content moderation and compliance checks before anything goes live, then live tracking once it does.",
  },
  {
    title: "Optimise",
    accent: "bg-rose-400",
    description:
      "Performance dashboards, sentiment analysis and creator benchmarking, so budget moves to what works.",
  },
];

const PIPELINE = [
  "Creator intelligence",
  "Campaign workflows",
  "Scalable activations",
  "AI moderation",
  "Reporting & insights",
];

const REPORTING = [
  "Campaign dashboard with views, reach and engagement",
  "Live link tracking for every post",
  "Audience age, gender and city for each creator",
  "Comment sentiment and purchase intent",
];

const Technology = () => {
  return (
    <section className="w-full bg-primary px-4 py-16 text-primary-foreground md:py-24">
      <div className="container mx-auto flex max-w-6xl flex-col items-center gap-10 md:gap-14">
        <div className="flex flex-col items-center gap-5 text-center">
          <p className="flex w-min items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-neutral-500/20 bg-neutral-800 p-1.5 pr-3 text-[12px] shadow">
            <span className="rounded-md border border-neutral-500/20 bg-linear-to-br from-purple-400 via-background to-orange-400 px-2 py-0.5 text-[11px] font-normal text-primary shadow">
              AI
            </span>
            <span className="font-normal tracking-wide text-primary-foreground/70">
              Technology-enabled creator marketing
            </span>
          </p>
          <h2 className="h2 max-w-3xl text-balance">
            Creator intelligence, AI workflows and a team that executes
          </h2>
          <p className="max-w-2xl text-sm text-pretty text-primary-foreground/60 md:text-base">
            Most agencies run creators from a spreadsheet. We run every campaign
            on our own platform, so you get the speed of AI and the judgement of
            a team that has delivered {STATS.CAMPAIGNS} campaigns.
          </p>
        </div>

        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STAGES.map((stage, i) => (
            <motion.article
              key={stage.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: i * 0.08, duration: 0.4, ease: "easeOut" }}
              className="rounded-xl border border-primary-foreground/10 bg-primary-foreground/5 p-6"
            >
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2.5">
                  <span
                    className={`inline-flex size-3 rotate-45 rounded-xs ${stage.accent}`}
                  />
                  <h3 className="h3">{stage.title}</h3>
                </span>
                <span className="text-xs font-medium tabular-nums text-primary-foreground/30">
                  0{i + 1}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-primary-foreground/60">
                {stage.description}
              </p>
            </motion.article>
          ))}
        </div>

        <ol
          aria-label="End-to-end creator activation"
          className="flex flex-wrap items-center justify-center gap-x-2 gap-y-3 text-xs text-primary-foreground/60 md:text-sm"
        >
          {PIPELINE.map((step, i) => (
            <li key={step} className="flex items-center gap-2">
              {i > 0 && (
                <ChevronRight
                  aria-hidden="true"
                  className="size-4 text-primary-foreground/30"
                />
              )}
              <span className="rounded-full border border-primary-foreground/10 px-3 py-1.5">
                {step}
              </span>
            </li>
          ))}
        </ol>

        <div className="mt-4 grid w-full grid-cols-1 items-center gap-8 md:mt-10 lg:grid-cols-12 lg:gap-12">
          <div className="scroll-scale-in overflow-hidden rounded-xl border border-primary-foreground/10 bg-white/5 p-1.5 shadow-lg lg:col-span-7">
            <img
              src="/platform/campaign_insights.png"
              alt="A live Cre8r campaign dashboard showing creators, posts, reach, views and engagement"
              width={2880}
              height={1800}
              loading="lazy"
              decoding="async"
              className="h-auto w-full rounded-lg"
            />
          </div>
          <div className="flex flex-col gap-5 lg:col-span-5">
            <h3 className="h3">Know what every creator delivered</h3>
            <p className="text-sm leading-relaxed text-primary-foreground/60 md:text-base">
              Every campaign reports on one dashboard while it runs, not in a
              deck two weeks after it ends.
            </p>
            <ul className="flex flex-col gap-3">
              {REPORTING.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-primary-foreground/80"
                >
                  <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-primary-foreground/10">
                    <Check className="size-3" strokeWidth={2.5} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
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
        </div>
      </div>
    </section>
  );
};

export default Technology;
