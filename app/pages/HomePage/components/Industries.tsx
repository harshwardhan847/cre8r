import { motion } from "motion/react";
import {
  Car,
  HeartPulse,
  Plane,
  Shirt,
  Sofa,
  Sparkles,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import { Button } from "~/components/ui/button";
import { CTA } from "~/constants";

type Industry = {
  icon: LucideIcon;
  title: string;
  brands: string[];
};

// Clients from BRAND_LOGOS, grouped by category. A brand is only listed under
// a category it clearly belongs to; the full set is on the logo wall.
const INDUSTRIES: Industry[] = [
  {
    icon: Car,
    title: "Automotive & mobility",
    brands: ["Tata Motors", "Hyundai", "MG Motor", "Euler Motors", "EKA Mobility", "John Deere"],
  },
  {
    icon: Shirt,
    title: "Fashion & lifestyle",
    brands: ["Reebok", "Louis Philippe", "Peter England", "Planet Fashion", "Tanishq", "The Sock Street"],
  },
  {
    icon: UtensilsCrossed,
    title: "Food & FMCG",
    brands: ["Fortune", "Marico", "Subway", "Dam Good Fish"],
  },
  {
    icon: Sparkles,
    title: "Beauty & personal care",
    brands: ["Kaya", "Lacto Calamine", "Re'equil", "Sanfe", "Bontress Pro"],
  },
  {
    icon: Plane,
    title: "Travel & entertainment",
    brands: ["MakeMyTrip", "PVR Cinemas"],
  },
  {
    icon: Sofa,
    title: "Home & electronics",
    brands: ["Kurlon", "Kärcher", "Canon"],
  },
  {
    icon: HeartPulse,
    title: "Health, finance & tech",
    brands: ["Narayana Health", "IDFC First Bank", "Piramal", "Zoho"],
  },
];

const Industries = () => {
  return (
    <section className="w-full border-t border-border/10 py-12 md:py-24">
      <div className="container mx-auto flex max-w-6xl flex-col gap-10 px-4 md:gap-14 md:px-8">
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="eyebrow">Industries</p>
          <h2 className="h2 max-w-3xl text-balance">
            From cars to cosmetics, campaigns in your category
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.map((industry, i) => {
            const Icon = industry.icon;
            return (
              <motion.article
                key={industry.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ delay: (i % 4) * 0.06, duration: 0.4, ease: "easeOut" }}
                className="flex flex-col gap-4 rounded-2xl border border-border/10 bg-white p-6 shadow-sm"
              >
                <span className="inline-flex size-10 items-center justify-center rounded-xl bg-neutral-100 text-foreground">
                  <Icon className="size-5" strokeWidth={1.75} />
                </span>
                <h3 className="text-base font-medium">{industry.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {industry.brands.join(" · ")}
                </p>
              </motion.article>
            );
          })}

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ delay: 0.18, duration: 0.4, ease: "easeOut" }}
            className="flex flex-col justify-between gap-6 rounded-2xl bg-primary p-6 text-primary-foreground shadow-sm"
          >
            <div className="flex flex-col gap-2">
              <h3 className="text-base font-medium">Your category next?</h3>
              <p className="text-sm leading-relaxed text-primary-foreground/60">
                Tell us your product and audience. On a 30-minute call we'll
                show you creators who fit.
              </p>
            </div>
            {/* Full width with no arrow: at four columns the card is too
                narrow for the label plus an icon. */}
            <Button
              size="lg"
              className="h-10 w-full bg-white px-3 font-normal text-neutral-900 hover:bg-neutral-100"
              asChild
            >
              <a href={CTA.BRAND.href} target="_blank" rel="noopener noreferrer">
                {CTA.BRAND.label}
              </a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Industries;
