import { Link } from "react-router";
import { motion } from "motion/react";
import {
  ArrowRight,
  Clapperboard,
  Megaphone,
  ScanSearch,
  ShoppingBag,
  Users,
  type LucideIcon,
} from "lucide-react";
import { CONSTANTS, STATS } from "~/constants";
import { cn } from "~/lib/utils";

// Affiliate & attribution is announced but not live. Its status is read from
// the product nav, so the badge disappears here the moment it is lifted there.
const affiliateNavItem = CONSTANTS.NAV_CATEGORIES.product.items.find(
  (item) => item.id === "affiliate",
);
const affiliateComingSoon = Boolean(
  affiliateNavItem && "comingSoon" in affiliateNavItem && affiliateNavItem.comingSoon,
);

type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
  iconClass: string;
  href?: string;
  comingSoon?: boolean;
  /** Grid span on large screens: three across the top row, two below. */
  span: string;
};

const SERVICES: Service[] = [
  {
    icon: ScanSearch,
    title: "Creator discovery & intelligence",
    description: `AI search across ${STATS.CREATORS} creator profiles, with audience age, gender, city and an authenticity check on every one, so you pay for real audiences.`,
    iconClass: "bg-violet-50 text-violet-600",
    href: "/product/discovery",
    span: "lg:col-span-2",
  },
  {
    icon: Users,
    title: "UGC & influencer collaborations",
    description:
      "Barter, paid collaborations and UGC production, with one creator or five hundred. We handle outreach, onboarding, agreements and briefs.",
    iconClass: "bg-emerald-50 text-emerald-600",
    href: "/product/execution",
    span: "lg:col-span-2",
  },
  {
    icon: Clapperboard,
    title: "AI content production",
    description:
      "AI creator videos across formats and languages, ready for reels, ads and regional markets.",
    iconClass: "bg-amber-50 text-amber-600",
    span: "lg:col-span-2",
  },
  {
    icon: Megaphone,
    title: "Paid media & performance marketing",
    description:
      "We put paid spend behind your best creator content, with targeted ads built to convert, not just to reach.",
    iconClass: "bg-sky-50 text-sky-600",
    span: "lg:col-span-3",
  },
  {
    icon: ShoppingBag,
    title: "Affiliate commerce & attribution",
    description:
      "Creator-led sales with coupon tracking and Shopify attribution, so every sale traces back to the creator who drove it.",
    iconClass: "bg-rose-50 text-rose-600",
    href: "/product/affiliate-roi",
    comingSoon: affiliateComingSoon,
    span: "md:col-span-2 lg:col-span-3",
  },
];

const Services = () => {
  return (
    <section
      id="services"
      className="w-full scroll-mt-24 py-12 md:py-24 border-t border-border/10"
    >
      <div className="container mx-auto px-4 md:px-8 max-w-6xl flex flex-col gap-10 md:gap-14">
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="eyebrow">What we do</p>
          <h2 className="h2 max-w-3xl text-balance">
            Creator-led content and performance marketing, under one roof
          </h2>
          <p className="body max-w-2xl text-pretty">
            Pick one service or run all five together. The same team plans,
            runs and measures every campaign, so nothing gets lost between
            agencies.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
          {SERVICES.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.06, duration: 0.4, ease: "easeOut" }}
                className={cn(
                  "group flex flex-col rounded-2xl border border-border/10 bg-white p-6 shadow-sm transition-shadow hover:shadow-md md:p-8",
                  service.span,
                )}
              >
                <div className="flex items-start justify-between gap-4">
                  <span
                    className={cn(
                      "inline-flex size-11 items-center justify-center rounded-xl",
                      service.iconClass,
                    )}
                  >
                    <Icon className="size-5" strokeWidth={1.75} />
                  </span>
                  <span className="text-xs font-medium tabular-nums text-muted-foreground/50">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="h3 mt-6 flex flex-wrap items-center gap-2">
                  {service.title}
                  {service.comingSoon && (
                    <span className="rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-amber-700">
                      Coming soon
                    </span>
                  )}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground md:text-base">
                  {service.description}
                </p>
                {service.href && (
                  <Link
                    to={service.href}
                    className="mt-6 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-foreground underline-offset-4 hover:underline"
                  >
                    Learn more
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
