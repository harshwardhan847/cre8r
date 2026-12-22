import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Link } from "react-router";
import { motion, useInView, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  BadgeCheck,
  Check,
  Clapperboard,
  Megaphone,
  ScanSearch,
  Search,
  ShoppingBag,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";
import { CAMPAIGN_VIDEOS, CONSTANTS, STATS } from "~/constants";
import { cn } from "~/lib/utils";

// Affiliate & attribution is announced but not live. Its status is read from
// the product nav, so the badge disappears here the moment it is lifted there.
const affiliateNavItem = CONSTANTS.NAV_CATEGORIES.product.items.find(
  (item) => item.id === "affiliate",
);
const affiliateComingSoon = Boolean(
  affiliateNavItem && "comingSoon" in affiliateNavItem && affiliateNavItem.comingSoon,
);

const thumb = (index: number) => {
  const video = CAMPAIGN_VIDEOS[index % CAMPAIGN_VIDEOS.length];
  return { src: `/video_thumbs/${video.url.split("/").pop()}.webp`, brand: video.brand };
};

/** Runs `tick` every `ms` while `ref` is on screen, unless motion is reduced. */
function useTicker(ms: number) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const reduceMotion = useReducedMotion();
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!inView || reduceMotion) return;
    const timer = setInterval(() => setTick((t) => t + 1), ms);
    return () => clearInterval(timer);
  }, [inView, reduceMotion, ms]);
  return { ref, tick };
}

/* ------------------------------------------------------------------ visuals */

const QUERIES = ["Beauty creators in Mumbai", "Tamil food creators", "Fitness, 25–34, Pune"];

/** A search box that types a query, then shows matching creators. */
const DiscoveryVisual = () => {
  const { ref, tick } = useTicker(90);
  // Each query types out over ~30 ticks, holds for ~25, then the next starts.
  const cycle = 55;
  const query = QUERIES[Math.floor(tick / cycle) % QUERIES.length];
  const typed = query.slice(0, Math.min(query.length, (tick % cycle) + 1));
  const done = tick === 0 || typed.length === query.length;

  return (
    <div ref={ref} className="flex flex-col gap-3">
      <div className="flex h-11 items-center gap-2.5 rounded-xl border border-border/15 bg-white px-3.5 shadow-sm">
        <Search className="size-4 shrink-0 text-muted-foreground" />
        <span className="truncate text-sm">
          {tick === 0 ? QUERIES[0] : typed}
          <span className="ml-px inline-block h-4 w-px translate-y-0.5 animate-pulse bg-foreground" />
        </span>
        <span className="ml-auto shrink-0 rounded-md bg-violet-50 px-1.5 py-0.5 text-[10px] font-semibold text-violet-600">
          AI
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[0, 4, 5].map((n, i) => {
          const t = thumb(n);
          return (
            <motion.div
              key={`${query}-${n}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: done ? 1 : 0.35, y: 0 }}
              transition={{ delay: done ? i * 0.08 : 0, duration: 0.25 }}
              className="flex items-center gap-2 rounded-lg border border-border/10 bg-white p-1.5 pr-2"
            >
              <img
                src={t.src}
                alt=""
                loading="lazy"
                className="size-7 shrink-0 rounded-full object-cover object-top"
              />
              <span className="flex min-w-0 flex-col gap-1">
                <span className="h-1.5 w-10 max-w-full rounded-full bg-neutral-200" />
                <span className="flex items-center gap-0.5 text-[9px] font-medium text-emerald-600">
                  <BadgeCheck className="size-2.5" /> Real
                </span>
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

/** A fanned stack of real campaign videos that spreads on hover. */
const CollabVisual = () => (
  <div className="relative mx-auto h-40 w-full max-w-72">
    {[1, 3, 5, 8].map((n, i) => {
      const t = thumb(n);
      const offset = i - 1.5;
      return (
        <div
          key={n}
          className="absolute top-1/2 left-1/2 aspect-9/16 w-[4.5rem] overflow-hidden rounded-xl border-2 border-white bg-neutral-200 shadow-md transition-transform duration-500 ease-out [transform:translate(calc(-50%_+_var(--x)),-50%)_rotate(var(--r))] group-hover:[--r:var(--r-open)] group-hover:[--x:var(--x-open)]"
          style={
            {
              zIndex: 10 - Math.abs(Math.round(offset)),
              "--x": `${offset * 40}px`,
              "--r": `${offset * 7}deg`,
              "--x-open": `${offset * 70}px`,
              "--r-open": `${offset * 3}deg`,
            } as CSSProperties
          }
        >
          <img src={t.src} alt="" loading="lazy" className="h-full w-full object-cover" />
          <span className="absolute bottom-1 left-1 rounded-full bg-black/60 px-1.5 py-px text-[8px] font-medium text-white">
            {t.brand}
          </span>
        </div>
      );
    })}
  </div>
);

const LANGS = ["हिंदी", "தமிழ்", "English", "తెలుగు", "বাংলা"];

/** One video, three ad formats, a cycling language label. */
const AiContentVisual = () => {
  const { ref, tick } = useTicker(1400);
  const t = thumb(6);
  const frames = [
    { label: "9:16", className: "aspect-9/16 w-12" },
    { label: "1:1", className: "aspect-square w-16" },
    { label: "16:9", className: "aspect-video w-24" },
  ];
  return (
    <div ref={ref} className="flex flex-col items-center gap-3">
      <div className="flex items-end justify-center gap-2.5">
        {frames.map((f) => (
          <div key={f.label} className="flex flex-col items-center gap-1">
            <div className={cn("relative overflow-hidden rounded-lg bg-neutral-200 shadow-sm", f.className)}>
              <img src={t.src} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
            </div>
            <span className="text-[10px] tabular-nums text-muted-foreground">{f.label}</span>
          </div>
        ))}
      </div>
      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700">
        <Sparkles className="size-3" />
        <motion.span
          key={tick}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="min-w-12 text-center"
        >
          {LANGS[tick % LANGS.length]}
        </motion.span>
      </span>
    </div>
  );
};

const BARS = [22, 30, 26, 38, 46, 62, 84];

/** Bars that climb once paid spend goes behind the content. */
const PaidVisual = () => (
  <div className="flex flex-col gap-2">
  <div className="flex h-32 items-end gap-2 px-2">
    {BARS.map((h, i) => {
      const boosted = i >= 4;
      return (
        <motion.span
          key={i}
          className={cn(
            "flex-1 rounded-t-md",
            boosted ? "bg-sky-500" : "bg-sky-100",
          )}
          initial={{ height: 0 }}
          whileInView={{ height: `${h}%` }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ delay: i * 0.07, duration: 0.5, ease: "easeOut" }}
        />
      );
    })}
  </div>
    <div className="flex justify-between px-2 text-[10px] font-medium text-muted-foreground">
      <span>Organic</span>
      <span className="text-sky-600">Boosted</span>
    </div>
  </div>
);

/** A creator's coupon turning into an attributed sale. */
const AffiliateVisual = () => (
  <div className="flex flex-col items-center gap-2.5">
    <motion.span
      className="rounded-lg border-2 border-dashed border-rose-300 bg-rose-50 px-4 py-1.5 font-mono text-sm font-semibold tracking-wider text-rose-600"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
    >
      CREATOR15
    </motion.span>
    <motion.span
      aria-hidden="true"
      className="h-5 w-px bg-border/30"
      initial={{ scaleY: 0 }}
      whileInView={{ scaleY: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.3 }}
      style={{ originY: 0 }}
    />
    <motion.span
      className="flex items-center gap-2 rounded-xl border border-border/10 bg-white px-3 py-2 text-xs shadow-sm"
      initial={{ opacity: 0, y: 6 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.5 }}
    >
      <span className="inline-flex size-5 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
        <Check className="size-3" strokeWidth={2.5} />
      </span>
      Sale attributed to creator
    </motion.span>
  </div>
);

/* ----------------------------------------------------------------- services */

type Service = {
  icon: LucideIcon;
  title: string;
  line: string;
  iconClass: string;
  visual: ReactNode;
  href?: string;
  comingSoon?: boolean;
  /** Grid span on large screens: two across the top row, three below. */
  span: string;
};

const SERVICES: Service[] = [
  {
    icon: ScanSearch,
    title: "Creator discovery",
    line: `AI search across ${STATS.CREATORS} vetted profiles.`,
    iconClass: "bg-violet-50 text-violet-600",
    visual: <DiscoveryVisual />,
    href: "/product/discovery",
    span: "lg:col-span-3",
  },
  {
    icon: Users,
    title: "UGC & influencer collabs",
    line: "Barter, paid or UGC, with 5 creators or 500.",
    iconClass: "bg-emerald-50 text-emerald-600",
    visual: <CollabVisual />,
    href: "/product/execution",
    span: "lg:col-span-3",
  },
  {
    icon: Clapperboard,
    title: "AI content production",
    line: "Creator-style videos in any format and language.",
    iconClass: "bg-amber-50 text-amber-600",
    visual: <AiContentVisual />,
    span: "lg:col-span-2",
  },
  {
    icon: Megaphone,
    title: "Paid media",
    line: "Ad spend behind your best creator content.",
    iconClass: "bg-sky-50 text-sky-600",
    visual: <PaidVisual />,
    span: "lg:col-span-2",
  },
  {
    icon: ShoppingBag,
    title: "Affiliate & attribution",
    line: "Every sale traced to the creator who drove it.",
    iconClass: "bg-rose-50 text-rose-600",
    visual: <AffiliateVisual />,
    href: "/product/affiliate-roi",
    comingSoon: affiliateComingSoon,
    span: "md:col-span-2 lg:col-span-2",
  },
];

const ServiceCard = ({ service, index }: { service: Service; index: number }) => {
  const Icon = service.icon;
  const body = (
    <>
      <div className="flex h-52 items-center justify-center overflow-hidden rounded-xl bg-neutral-50/80 p-5">
        <div className="w-full">{service.visual}</div>
      </div>
      <div className="flex items-start gap-3 px-1">
        <span
          className={cn(
            "inline-flex size-9 shrink-0 items-center justify-center rounded-lg",
            service.iconClass,
          )}
        >
          <Icon className="size-4" strokeWidth={1.75} />
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <h3 className="flex flex-wrap items-center gap-2 text-base font-medium">
            {service.title}
            {service.comingSoon && (
              <span className="rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-amber-700">
                Coming soon
              </span>
            )}
          </h3>
          <p className="text-sm text-muted-foreground">{service.line}</p>
        </div>
        {service.href && (
          <ArrowUpRight className="size-4 shrink-0 text-muted-foreground/50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
        )}
      </div>
    </>
  );

  const className =
    "group flex h-full flex-col gap-5 rounded-2xl border border-border/10 bg-white p-3 pb-5 shadow-sm transition-shadow hover:shadow-md";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ delay: (index % 3) * 0.06, duration: 0.4, ease: "easeOut" }}
      className={service.span}
    >
      {service.href ? (
        <Link to={service.href} className={className} aria-label={`${service.title}: learn more`}>
          {body}
        </Link>
      ) : (
        <article className={className}>{body}</article>
      )}
    </motion.div>
  );
};

const Services = () => {
  return (
    <section
      id="services"
      className="w-full scroll-mt-24 border-t border-border/10 py-12 md:py-24"
    >
      <div className="container mx-auto flex max-w-6xl flex-col gap-10 px-4 md:gap-14 md:px-8">
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="eyebrow">What we do</p>
          <h2 className="h2 max-w-3xl text-balance">Creator marketing, under one roof</h2>
          <p className="body max-w-xl text-pretty">Pick one service or run all five.</p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
