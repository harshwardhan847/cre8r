import type { ReactNode } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  FileText,
  Radio,
  Search,
  Send,
  ShieldCheck,
} from "lucide-react";
import { CreatorMap } from "~/components/CreatorMap";
import { BRAND_LOGOS, ELIGIBILITY } from "~/constants";
import { cn } from "~/lib/utils";
import {
  HOW_IT_WORKS_PATH,
  HOW_IT_WORKS_SECTIONS,
  type HowItWorksSectionId,
} from "~/pages/HowItWorksPage/sections";

const STEP_ICONS = [Search, Send, FileText, ShieldCheck, Radio, BarChart3];
const STEP_LABELS = ["Find", "Sign", "Brief", "Review", "Track", "Report"];

/** A row of six steps that fills in, left to right, as it scrolls into view. */
const StepsVisual = () => (
  <ol className="relative flex items-start justify-between gap-1">
    <span aria-hidden="true" className="absolute top-5 right-6 left-6 h-px bg-border/20" />
    <motion.span
      aria-hidden="true"
      className="absolute top-5 left-6 h-px origin-left bg-foreground"
      style={{ right: "1.5rem" }}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 1.4, ease: "easeInOut" }}
    />
    {STEP_ICONS.map((Icon, i) => (
      <li key={STEP_LABELS[i]} className="relative z-10 flex flex-col items-center gap-2">
        <motion.span
          className="inline-flex size-10 items-center justify-center rounded-full border border-border/15 bg-white shadow-sm"
          initial={{ scale: 0.6, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ delay: i * 0.22, duration: 0.3 }}
        >
          <Icon className="size-4" strokeWidth={1.75} />
        </motion.span>
        <span className="text-[11px] font-medium text-muted-foreground sm:text-xs">
          {STEP_LABELS[i]}
        </span>
      </li>
    ))}
  </ol>
);

const MOSAIC = ["Tata Motors", "Reebok", "Tanishq", "Fortune", "MakeMyTrip", "Kaya"]
  .map((name) => BRAND_LOGOS.find((logo) => logo.name === name))
  .filter((logo) => logo !== undefined);

const LogoVisual = () => (
  <div className="grid grid-cols-3 gap-2">
    {MOSAIC.map((logo, i) => (
      <motion.span
        key={logo.name}
        className="flex h-12 items-center justify-center rounded-lg bg-neutral-50"
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: i * 0.06 }}
      >
        <img
          src={logo.src}
          alt={logo.name}
          loading="lazy"
          className="max-h-6 max-w-[70%] object-contain opacity-70 grayscale transition group-hover:opacity-100 group-hover:grayscale-0"
        />
      </motion.span>
    ))}
  </div>
);

const ChatVisual = () => (
  <div className="flex flex-col gap-2 text-sm">
    <motion.span
      className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-primary px-3.5 py-2 text-primary-foreground"
      initial={{ opacity: 0, x: 12 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
    >
      How fast can we go live?
    </motion.span>
    <motion.span
      className="max-w-[85%] rounded-2xl rounded-bl-sm bg-neutral-100 px-3.5 py-2"
      initial={{ opacity: 0, x: -12 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.5 }}
    >
      Usually in {ELIGIBILITY.CAMPAIGN_TIMELINE}.
    </motion.span>
  </div>
);

const CARDS: Record<
  HowItWorksSectionId,
  { visual: ReactNode; className: string; visualClassName?: string }
> = {
  process: { visual: <StepsVisual />, className: "lg:col-span-2" },
  "scaled-activations": {
    visual: <CreatorMap compact className="mx-auto max-h-64" />,
    className: "lg:row-span-2",
    visualClassName: "flex-1 flex items-center",
  },
  industries: { visual: <LogoVisual />, className: "" },
  faqs: { visual: <ChatVisual />, className: "" },
};

/**
 * A bento of links into /how-it-works. Each card is a small picture of the
 * section it opens, in place of the long copy the homepage used to carry.
 */
const Explore = () => {
  return (
    <section className="w-full border-t border-border/10 py-12 md:py-20">
      <div className="container mx-auto flex max-w-6xl flex-col gap-8 px-4 md:gap-10 md:px-8">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="flex flex-col gap-3">
            <p className="eyebrow">How it works</p>
            <h2 className="h2 max-w-2xl text-balance">How a campaign runs</h2>
          </div>
          <Link
            to={HOW_IT_WORKS_PATH}
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline"
          >
            See how it works
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {HOW_IT_WORKS_SECTIONS.map((section) => {
            const card = CARDS[section.id];
            return (
              <Link
                key={section.id}
                to={`${HOW_IT_WORKS_PATH}#${section.id}`}
                className={cn(
                  "group flex flex-col gap-6 rounded-2xl border border-border/10 bg-white p-6 shadow-sm transition-shadow hover:shadow-md",
                  card.className,
                )}
              >
                <div className={card.visualClassName}>{card.visual}</div>
                <div className="mt-auto flex items-center justify-between gap-4">
                  <h3 className="text-base font-medium">{section.title}</h3>
                  <ArrowUpRight className="size-4 shrink-0 text-muted-foreground/50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Explore;
