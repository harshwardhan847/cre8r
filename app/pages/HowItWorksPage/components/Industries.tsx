import { AnimatePresence, motion } from "motion/react";
import {
  Car,
  HeartPulse,
  Play,
  Plane,
  Shirt,
  Sofa,
  Sparkles,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import { Button } from "~/components/ui/button";
import { BRAND_LOGOS, CTA } from "~/constants";
import { useAutoCycle } from "~/lib/use-auto-cycle";
import { cn } from "~/lib/utils";

type BrandName = (typeof BRAND_LOGOS)[number]["name"];

type Industry = {
  icon: LucideIcon;
  title: string;
  brands: BrandName[];
  /** A campaign Short from CAMPAIGN_VIDEOS, when we have one in the category. */
  video?: { id: string; brand: string };
};

// Clients from BRAND_LOGOS, grouped by category. A brand is only listed under
// a category it clearly belongs to; the full set is on the logo wall.
const INDUSTRIES: Industry[] = [
  {
    icon: Car,
    title: "Automotive",
    brands: ["Tata Motors", "Hyundai", "MG Motor", "Euler Motors", "EKA Mobility", "John Deere"],
  },
  {
    icon: Shirt,
    title: "Fashion",
    brands: ["Reebok", "Louis Philippe", "Peter England", "Planet Fashion", "Tanishq", "The Sock Street"],
    video: { id: "PNFbo5tpO9c", brand: "Reebok" },
  },
  {
    icon: UtensilsCrossed,
    title: "Food & FMCG",
    brands: ["Fortune", "Marico", "Subway", "Dam Good Fish"],
    video: { id: "4GQGr17Ace4", brand: "Fortune" },
  },
  {
    icon: Sparkles,
    title: "Beauty",
    brands: ["Kaya", "Lacto Calamine", "Re'equil", "Sanfe", "Bontress Pro"],
    video: { id: "1-7BVYDIlRA", brand: "Re'equil" },
  },
  {
    icon: Plane,
    title: "Travel",
    brands: ["MakeMyTrip", "PVR Cinemas"],
  },
  {
    icon: Sofa,
    title: "Home & electronics",
    brands: ["Kurlon", "Kärcher", "Canon"],
  },
  {
    icon: HeartPulse,
    title: "Health & finance",
    brands: ["Narayana Health", "IDFC First Bank", "Piramal", "Zoho"],
    video: { id: "E-Ge8ehnIE8", brand: "IDFC First Bank" },
  },
];

const logoByName = new Map(BRAND_LOGOS.map((logo) => [logo.name, logo]));

/**
 * Sizes a logo to a fixed visual area rather than a fixed height, so a square
 * mark and a long wordmark read at a similar weight (as in LogoMarquee).
 */
const logoStyle = (width: number, height: number) => {
  const ratio = width / height;
  const w = Math.min(130, Math.sqrt(2600 * ratio));
  return { width: w, height: w / ratio };
};

const Industries = () => {
  const { ref, index, select, cycling, interval, pauseProps } =
    useAutoCycle<HTMLDivElement>(INDUSTRIES.length, 4000);
  const industry = INDUSTRIES[index];
  const IndustryIcon = industry.icon;

  return (
    <section
      id="industries"
      className="w-full scroll-mt-24 border-t border-border/10 py-12 md:py-24"
    >
      <div
        ref={ref}
        {...pauseProps}
        className="container mx-auto flex max-w-6xl flex-col gap-8 px-4 md:gap-10 md:px-8"
      >
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="eyebrow">Industries</p>
          <h2 className="h2 max-w-3xl text-balance">From cars to cosmetics</h2>
        </div>

        <div
          role="tablist"
          aria-label="Industries"
          className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:justify-center md:px-0"
        >
          {INDUSTRIES.map((item, i) => {
            const Icon = item.icon;
            const selected = i === index;
            return (
              <button
                key={item.title}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="industry-panel"
                onClick={() => select(i)}
                className={cn(
                  "relative inline-flex h-10 shrink-0 items-center gap-2 overflow-hidden rounded-full border px-4 text-sm transition-colors",
                  selected
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border/15 bg-white text-muted-foreground hover:text-foreground",
                )}
              >
                <Icon className="size-4" strokeWidth={1.75} />
                {item.title}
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
          id="industry-panel"
          role="tabpanel"
          aria-label={industry.title}
        >
          {/* Logos and the campaign video swap together, so the layout never
              holds one category's logos beside another's video. */}
          <AnimatePresence mode="wait">
            <motion.div
              key={industry.title}
              className="grid grid-cols-1 gap-4 md:grid-cols-12"
              initial="hidden"
              animate="show"
              exit="hidden"
              variants={{
                hidden: { opacity: 0, transition: { duration: 0.15 } },
                show: { opacity: 1, transition: { staggerChildren: 0.05 } },
              }}
            >
              <ul
                className="grid grid-cols-2 content-start gap-3 sm:grid-cols-3 md:col-span-9"
              >
                {industry.brands.map((name) => {
                  const logo = logoByName.get(name);
                  if (!logo) return null;
                  return (
                    <motion.li
                      key={name}
                      variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
                      className="flex h-28 items-center justify-center rounded-2xl border border-border/10 bg-white p-4 shadow-sm"
                    >
                      <img
                        src={logo.src}
                        alt={logo.name}
                        loading="lazy"
                        style={logoStyle(logo.width, logo.height)}
                        className="object-contain"
                      />
                    </motion.li>
                  );
                })}
              </ul>

              {industry.video ? (
                <motion.a
                  href={`https://www.youtube.com/watch?v=${industry.video.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  variants={{ hidden: { opacity: 0, scale: 0.96 }, show: { opacity: 1, scale: 1 } }}
                  className="group relative mx-auto aspect-9/16 w-40 overflow-hidden rounded-2xl bg-neutral-900 shadow-md md:col-span-3 md:mx-0 md:w-full md:max-w-44 md:justify-self-end"
                >
                  <img
                    src={`/video_thumbs/${industry.video.id}.webp`}
                    alt={`${industry.video.brand} creator campaign video`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent" />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="inline-flex size-12 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur transition-transform group-hover:scale-110">
                      <Play className="ml-0.5 size-5" fill="currentColor" />
                    </span>
                  </span>
                  <span className="absolute bottom-3 left-3 text-xs font-medium text-white">
                    {industry.video.brand} campaign
                  </span>
                </motion.a>
              ) : (
                <motion.div
                  variants={{ hidden: { opacity: 0, scale: 0.96 }, show: { opacity: 1, scale: 1 } }}
                  className="hidden aspect-9/16 flex-col justify-between rounded-2xl bg-neutral-900 p-5 text-white shadow-md md:col-span-3 md:flex md:w-full md:max-w-44 md:justify-self-end"
                >
                  <IndustryIcon className="size-8 text-white/80" strokeWidth={1.5} />
                  <div>
                    <p className="text-4xl font-light tabular-nums">{industry.brands.length}</p>
                    <p className="mt-1 text-sm text-white/60">{industry.title} brands</p>
                  </div>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 rounded-2xl bg-primary p-6 text-primary-foreground sm:flex-row md:px-8">
          <p className="text-base font-medium">Your category next?</p>
          <Button
            size="lg"
            className="h-10 w-full bg-white px-5 font-normal text-neutral-900 hover:bg-neutral-100 sm:w-auto"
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

export default Industries;
