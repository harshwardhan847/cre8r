import { motion } from "motion/react";
import { Check } from "lucide-react";
import { Button } from "~/components/ui/button";
import { CTA, ELIGIBILITY } from "~/constants";

const STEPS = [
  {
    title: "Discovery & segmentation",
    description: "Audience mapping, regional creator selection and a creator shortlist.",
  },
  {
    title: "Outreach & onboarding",
    description: "Creator communication, onboarding, agreements and coordination.",
  },
  {
    title: "Briefing & activation",
    description: "Content guidelines, campaign rollout, store visits and creator deployments.",
  },
  {
    title: "Content review & compliance",
    description: "Every draft checked for hashtags, CTAs and disclosures before it goes live.",
  },
  {
    title: "Live campaign monitoring",
    description: "Real-time tracking, escalations and creator coordination while posts are live.",
  },
  {
    title: "Reporting & optimisation",
    description: "Performance dashboards, sentiment analysis and insights for the next campaign.",
  },
];

const INCLUDED = [
  {
    title: "Content creation & supervision",
    description: "A creative team that writes and supervises content people engage with.",
  },
  {
    title: "Servicing support",
    description: "A dedicated team for campaign rollout and optimisation.",
  },
  {
    title: "Campaign planning",
    description: "Budget split across platforms based on your goals and KPIs.",
  },
  {
    title: "Reporting & optimisation",
    description: "Interactive dashboards to track spend and optimise as you go.",
  },
];

const Workflow = () => {
  return (
    <section
      id="how-it-works"
      className="w-full scroll-mt-24 py-12 md:py-24"
    >
      <div className="container mx-auto flex max-w-6xl flex-col gap-10 px-4 md:gap-16 md:px-8">
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="eyebrow">How it works</p>
          <h2 className="h2 max-w-3xl text-balance">
            From brief to final report in six steps
          </h2>
          <p className="body max-w-2xl text-pretty">
            A dedicated Cre8r team runs every step on our platform. You approve
            the content; we handle everything else.
          </p>
        </div>

        {/* Vertical timeline on small screens, one horizontal row on large. */}
        <ol className="grid grid-cols-1 lg:grid-cols-6">
          {STEPS.map((step, i) => {
            const isLast = i === STEPS.length - 1;
            return (
              <motion.li
                key={step.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ delay: i * 0.07, duration: 0.4, ease: "easeOut" }}
                className="flex gap-4 lg:flex-col lg:gap-5"
              >
                <div className="flex flex-col items-center lg:flex-row">
                  <span className="z-10 inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-border/15 bg-white text-sm font-medium tabular-nums shadow-sm">
                    0{i + 1}
                  </span>
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className="my-2 w-px flex-1 bg-border/15 lg:mx-3 lg:my-0 lg:h-px lg:w-auto"
                    />
                  )}
                </div>
                <div className="pb-8 lg:pb-0 lg:pr-6">
                  <h3 className="text-base font-medium leading-snug">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </motion.li>
            );
          })}
        </ol>

        <div className="rounded-2xl border border-border/10 bg-white p-6 shadow-sm md:p-10">
          <p className="eyebrow">Included with every managed campaign</p>
          <ul className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {INCLUDED.map((item) => (
              <li key={item.title} className="flex gap-3">
                <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                  <Check className="size-3" strokeWidth={2.5} />
                </span>
                <div>
                  <p className="text-sm font-medium">{item.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-border/10 pt-6 sm:flex-row sm:items-center">
            <p className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">
                Campaigns go live in {ELIGIBILITY.CAMPAIGN_TIMELINE}.
              </span>{" "}
              Tell us the product, audience and launch date.
            </p>
            <Button className="h-11 shrink-0 px-5 font-normal" size="lg" asChild>
              <a href={CTA.BRAND.href} target="_blank" rel="noopener noreferrer">
                {CTA.BRAND.label}
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Workflow;
